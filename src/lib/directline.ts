// Minimal Direct Line 3.0 client tailored for this app's chat UI.
//
// We talk to the REST API directly instead of pulling in `botframework-directlinejs`
// (a large RxJS-based SDK) because we render our own bubbles/typing states and only
// need: token bootstrap, conversation start, activity push (WebSocket, falling back
// to polling), and sending messages.
//
// Docs: https://learn.microsoft.com/azure/bot-service/rest-api/bot-framework-rest-direct-line-3-0-concepts

const DEFAULT_DOMAIN = "https://directline.botframework.com/v3/directline"

export type DirectLineConnectionStatus =
  "connecting" | "online" | "reconnecting" | "error"

export type DirectLineSuggestedAction = {
  type: string
  title: string
  value?: string
}

export type DirectLineActivity = {
  id?: string
  type: string
  /** Present on event activities, e.g. "turn.complete". */
  name?: string
  timestamp?: string
  from?: { id: string; name?: string; role?: string }
  text?: string
  suggestedActions?: { actions: DirectLineSuggestedAction[] }
}

export type DirectLineClientOptions = {
  /**
   * Copilot Studio "Web channel security" token endpoint. Safe to expose to the
   * client: it mints a short-lived, conversation-scoped token per visitor.
   */
  tokenEndpoint?: string
  /**
   * Raw Direct Line secret. Only use this for local experiments — it never
   * expires and anyone reading the client bundle can extract it.
   */
  secret?: string
  domain?: string
}

type ActivityListener = (activity: DirectLineActivity) => void
type StatusListener = (status: DirectLineConnectionStatus) => void

export class DirectLineClient {
  private domain: string
  private tokenEndpoint: string | undefined
  private secret: string | undefined
  private token: string | null = null
  private conversationId: string | null = null
  private watermark: string | undefined
  private ws: WebSocket | null = null
  private usingPolling = false
  private disposed = false
  private refreshTimer: number | undefined
  private pollTimer: number | undefined
  private seenActivityIds = new Set<string>()
  private sentActivityIds = new Set<string>()
  private pendingEchoes: { text: string; expiresAt: number }[] = []
  private activityListeners = new Set<ActivityListener>()
  private statusListeners = new Set<StatusListener>()
  private status: DirectLineConnectionStatus = "connecting"
  private lifecycle = new AbortController()

  readonly userId = `dl-user-${Math.random().toString(36).slice(2, 10)}`

  constructor(options: DirectLineClientOptions = {}) {
    this.domain = options.domain ?? DEFAULT_DOMAIN
    this.tokenEndpoint = options.tokenEndpoint
    this.secret = options.secret
  }

  onActivity(listener: ActivityListener) {
    this.activityListeners.add(listener)
    return () => this.activityListeners.delete(listener)
  }

  onStatusChange(listener: StatusListener) {
    this.statusListeners.add(listener)
    listener(this.status)
    return () => this.statusListeners.delete(listener)
  }

  private setStatus(status: DirectLineConnectionStatus) {
    this.status = status
    this.statusListeners.forEach((listener) => listener(status))
  }

  async connect() {
    this.setStatus("connecting")

    try {
      const token = await this.fetchToken()
      if (this.disposed) return
      this.token = token

      await this.startConversation()
      if (this.disposed) return

      this.scheduleRefresh()
      this.setStatus("online")
    } catch (error) {
      if (!this.disposed) this.setStatus("error")
      throw error
    }
  }

  private async fetchToken(): Promise<string> {
    if (this.tokenEndpoint) {
      const res = await fetch(this.tokenEndpoint, {
        signal: this.lifecycle.signal,
      })
      if (!res.ok) {
        throw new Error(`토큰 엔드포인트 요청에 실패했어요 (${res.status})`)
      }
      const data = (await res.json()) as { token: string }
      return data.token
    }

    if (this.secret) {
      const res = await fetch(`${this.domain}/tokens/generate`, {
        method: "POST",
        headers: { Authorization: `Bearer ${this.secret}` },
        signal: this.lifecycle.signal,
      })
      if (!res.ok) {
        throw new Error(`토큰 발급에 실패했어요 (${res.status})`)
      }
      const data = (await res.json()) as { token: string }
      return data.token
    }

    throw new Error(
      "Direct Line 토큰 엔드포인트가 설정되지 않았어요. VITE_DIRECTLINE_TOKEN_ENDPOINT를 확인해주세요."
    )
  }

  private async startConversation() {
    const res = await fetch(`${this.domain}/conversations`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}` },
      signal: this.lifecycle.signal,
    })
    if (!res.ok) {
      throw new Error(`대화 시작에 실패했어요 (${res.status})`)
    }

    const data = (await res.json()) as {
      conversationId: string
      token?: string
      streamUrl?: string
    }
    if (this.disposed) return

    this.conversationId = data.conversationId
    if (data.token) this.token = data.token

    if (data.streamUrl) {
      this.connectWebSocket(data.streamUrl)
    } else {
      this.usingPolling = true
      this.pollActivities()
    }
  }

  private connectWebSocket(streamUrl: string) {
    try {
      const ws = new WebSocket(streamUrl)
      this.ws = ws

      ws.onmessage = (event) => {
        if (!event.data) return
        try {
          const payload = JSON.parse(event.data) as {
            activities?: DirectLineActivity[]
            watermark?: string
          }
          this.handleIncoming(payload.activities, payload.watermark)
          this.setStatus("online")
        } catch {
          // keepalive frames are empty strings; anything else unparsable is ignored
        }
      }
      ws.onerror = () => this.fallbackToPolling()
      ws.onclose = () => {
        if (!this.disposed && !this.usingPolling) this.fallbackToPolling()
      }
    } catch {
      this.fallbackToPolling()
    }
  }

  private fallbackToPolling() {
    if (this.usingPolling || this.disposed) return
    this.usingPolling = true
    this.ws?.close()
    this.ws = null
    this.pollActivities()
  }

  private async pollActivities() {
    if (this.disposed) return

    try {
      const url = new URL(
        `${this.domain}/conversations/${this.conversationId}/activities`
      )
      if (this.watermark) url.searchParams.set("watermark", this.watermark)

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${this.token}` },
        signal: this.lifecycle.signal,
      })

      if (res.status === 200) {
        const data = (await res.json()) as {
          activities: DirectLineActivity[]
          watermark?: string
        }
        this.handleIncoming(data.activities, data.watermark)
        this.setStatus("online")
      } else if (res.status === 401 || res.status === 403) {
        this.setStatus("error")
        return
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") this.setStatus("reconnecting")
    }

    if (!this.disposed) {
      this.pollTimer = window.setTimeout(() => this.pollActivities(), 1000)
    }
  }

  private handleIncoming(
    activities: DirectLineActivity[] | undefined,
    watermark: string | undefined
  ) {
    if (watermark) this.watermark = watermark
    if (!activities?.length) return

    const now = Date.now()
    this.pendingEchoes = this.pendingEchoes.filter((echo) => echo.expiresAt > now)

    for (const activity of activities) {
      if (activity.id) {
        if (this.seenActivityIds.has(activity.id)) continue
        this.seenActivityIds.add(activity.id)

        // Some Direct Line backends (Copilot Studio included) don't preserve
        // the `from.id` we send, and may not preserve the activity `id` from
        // the send response either — so neither is a reliable way to spot
        // our own message echoing back. Matching the text we just sent
        // against what comes back, within a short window, is what actually
        // holds up against those backends.
        if (this.sentActivityIds.has(activity.id)) continue
      }

      if (activity.type === "message" && activity.text) {
        const echoIndex = this.pendingEchoes.findIndex(
          (echo) => echo.text === activity.text
        )
        if (echoIndex !== -1) {
          this.pendingEchoes.splice(echoIndex, 1)
          continue
        }
      }

      this.activityListeners.forEach((listener) => listener(activity))
    }
  }

  private scheduleRefresh() {
    window.clearTimeout(this.refreshTimer)
    // Direct Line tokens are valid for 30 minutes; refresh well before that.
    this.refreshTimer = window.setTimeout(
      () => this.refreshToken(),
      20 * 60 * 1000
    )
  }

  private async refreshToken() {
    if (!this.token || this.disposed) return

    try {
      const res = await fetch(`${this.domain}/tokens/refresh`, {
        method: "POST",
        headers: { Authorization: `Bearer ${this.token}` },
        signal: this.lifecycle.signal,
      })
      if (res.ok) {
        const data = (await res.json()) as { token: string }
        this.token = data.token
      }
    } catch {
      // best-effort: if this failed, the next send/poll will surface an auth error
    } finally {
      if (!this.disposed) this.scheduleRefresh()
    }
  }

  /**
   * Copilot Studio agents don't greet automatically over Direct Line — sending
   * this event right after connecting triggers the bot's opening message the
   * same way the hosted webchat does.
   */
  async sendStartConversationEvent() {
    if (!this.conversationId || !this.token) return

    await fetch(
      `${this.domain}/conversations/${this.conversationId}/activities`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "event",
          name: "startConversation",
          from: { id: this.userId },
          value: "",
        }),
        signal: this.lifecycle.signal,
      }
    )
  }

  async sendMessage(text: string): Promise<string> {
    if (!this.conversationId || !this.token) {
      throw new Error("대화가 아직 연결되지 않았어요.")
    }

    // Registered before the request is even sent, so a fast echo arriving
    // over the WebSocket ahead of this call's own response can't race past it.
    this.pendingEchoes.push({ text, expiresAt: Date.now() + 8000 })

    const res = await fetch(
      `${this.domain}/conversations/${this.conversationId}/activities`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "message",
          from: { id: this.userId, name: "질문자" },
          text,
        }),
        signal: this.lifecycle.signal,
      }
    )

    if (!res.ok) {
      throw new Error(`메시지 전송에 실패했어요 (${res.status})`)
    }

    const data = (await res.json()) as { id: string }
    if (data.id) this.sentActivityIds.add(data.id)
    return data.id
  }

  dispose() {
    this.disposed = true
    this.lifecycle.abort()
    window.clearTimeout(this.refreshTimer)
    window.clearTimeout(this.pollTimer)
    this.ws?.close()
    this.ws = null
    this.activityListeners.clear()
    this.statusListeners.clear()
  }
}
