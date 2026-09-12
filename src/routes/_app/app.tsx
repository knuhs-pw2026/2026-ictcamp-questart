import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { createFileRoute } from "@tanstack/react-router"
import {
  AlertTriangle,
  RefreshCw,
  Send,
  Sparkles,
  User,
  Wifi,
  WifiOff,
} from "lucide-react"

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  DirectLineClient,
  type DirectLineActivity,
  type DirectLineConnectionStatus,
  type DirectLineSuggestedAction,
} from "@/lib/directline"

export const Route = createFileRoute("/_app/app")({
  component: DirectlinePage,
})

type ChatMessage = {
  id: string
  role: "user" | "bot"
  text: string
  /** Only the freshly-arrived bot message plays the reveal animation. */
  animate: boolean
  suggestedActions?: DirectLineSuggestedAction[]
}

const STARTER_SUGGESTIONS = [
  "오늘 밖에서 할 수 있는 짧은 퀘스트 추천해줘",
  "비 오는 날 실내에서 할 수 있는 창작 퀘스트 알려줘",
  "가족이 다 같이 할 수 있는 퀘스트 만들어줘",
  "관찰력을 키우는 퀘스트가 궁금해",
]

// Staggered copy so a long agent turn reads as steady progress, not a stall.
const WAITING_STAGES = [
  { after: 0, label: "생각을 시작했어요" },
  { after: 2200, label: "아이디어를 정리하고 있어요" },
  { after: 5500, label: "퀘스트를 다듬고 있어요, 거의 다 됐어요" },
  { after: 10000, label: "조금만 더 기다려주세요, 곧 도착해요" },
]

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function DirectlinePage() {
  // Remounting the conversation via `key` on retry gives every piece of state
  // (messages, status, refs) a clean slate for free, instead of resetting each
  // one by hand inside an effect.
  const [connectionAttempt, setConnectionAttempt] = useState(0)

  return (
    <DirectlineConversation
      key={connectionAttempt}
      onRetry={() => setConnectionAttempt((n) => n + 1)}
    />
  )
}

function DirectlineConversation({ onRetry }: { onRetry: () => void }) {
  const tokenEndpoint = import.meta.env.VITE_DIRECTLINE_TOKEN_ENDPOINT
  const secret = import.meta.env.VITE_DIRECTLINE_SECRET
  const isConfigured = Boolean(tokenEndpoint || secret)

  const [status, setStatus] = useState<DirectLineConnectionStatus>(() =>
    isConfigured ? "connecting" : "error"
  )
  const [connectError, setConnectError] = useState<string | null>(() =>
    isConfigured
      ? null
      : "Direct Line 토큰 엔드포인트가 설정되지 않았어요. .env 파일에 VITE_DIRECTLINE_TOKEN_ENDPOINT를 추가해주세요."
  )
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isWaiting, setIsWaiting] = useState(false)
  const [waitingLabel, setWaitingLabel] = useState(WAITING_STAGES[0].label)
  const [inputValue, setInputValue] = useState("")

  const clientRef = useRef<DirectLineClient | null>(null)
  const greetedRef = useRef(false)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const stickToBottomRef = useRef(true)

  const handleActivity = useCallback(
    (activity: DirectLineActivity, userId: string) => {
      if (activity.from?.id === userId) return

      if (activity.type === "typing") {
        setIsWaiting(true)
        return
      }

      // A turn can carry several message activities (interim steps from a
      // multi-step agent) before it's actually done, so only the explicit
      // turn.complete event clears the waiting indicator — not each message.
      if (activity.type === "event" && activity.name === "turn.complete") {
        setIsWaiting(false)
        return
      }

      if (activity.type === "message" && activity.text) {
        setMessages((prev) => [
          ...prev,
          {
            id: activity.id ?? createId(),
            role: "bot",
            text: activity.text ?? "",
            animate: true,
            suggestedActions: activity.suggestedActions?.actions,
          },
        ])
      }
    },
    []
  )

  useEffect(() => {
    if (!isConfigured) return

    const client = new DirectLineClient({ tokenEndpoint, secret })
    clientRef.current = client

    const unsubscribeStatus = client.onStatusChange((next) => {
      setStatus(next)

      if (next === "online" && !greetedRef.current) {
        greetedRef.current = true
        setIsWaiting(true)
        setWaitingLabel(WAITING_STAGES[0].label)
        client.sendStartConversationEvent().catch(() => {
          // Some agents don't listen for this event — the chat still works,
          // it just won't show a proactive greeting.
        })
      }
    })

    const unsubscribeActivity = client.onActivity((activity) =>
      handleActivity(activity, client.userId)
    )

    client.connect().catch((error: Error) => {
      setConnectError(error.message)
    })

    return () => {
      unsubscribeStatus()
      unsubscribeActivity()
      client.dispose()
      clientRef.current = null
    }
  }, [isConfigured, tokenEndpoint, secret, handleActivity])

  useEffect(() => {
    if (!isWaiting) return

    const timers = WAITING_STAGES.slice(1).map((stage) =>
      window.setTimeout(() => setWaitingLabel(stage.label), stage.after)
    )

    // Safety net: if turn.complete never arrives (dropped event, or a bot
    // that doesn't send it at all), don't leave the composer disabled forever.
    timers.push(window.setTimeout(() => setIsWaiting(false), 20000))

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [isWaiting])

  useEffect(() => {
    if (!stickToBottomRef.current) return
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages, isWaiting])

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    stickToBottomRef.current =
      el.scrollHeight - el.scrollTop - el.clientHeight < 120
  }

  const sendText = useCallback(
    (text: string) => {
      const trimmed = text.trim()
      const client = clientRef.current
      if (!trimmed || !client || status !== "online") return

      stickToBottomRef.current = true
      setMessages((prev) => [
        ...prev,
        { id: createId(), role: "user", text: trimmed, animate: false },
      ])
      setInputValue("")
      setIsWaiting(true)
      setWaitingLabel(WAITING_STAGES[0].label)

      client.sendMessage(trimmed).catch((error: Error) => {
        setIsWaiting(false)
        setConnectError(error.message)
      })
    },
    [status]
  )

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    sendText(inputValue)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      sendText(inputValue)
    }
  }

  const showStarterSuggestions = messages.length === 0 && status === "online"
  const showSkeleton =
    messages.length === 0 && status !== "online" && !connectError

  return (
    <div className="flex h-full flex-col">
      <ChatHeader status={status} onRetry={onRetry} />

      {connectError && status === "error" ? (
        <ConnectionErrorState message={connectError} onRetry={onRetry} />
      ) : (
        <>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            role="log"
            aria-live="polite"
            className="relative flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6"
          >
            {isWaiting && <WaitingProgressBar />}

            {showSkeleton && <MessageListSkeleton />}

            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onSuggestionClick={sendText}
              />
            ))}

            {showStarterSuggestions && (
              <StarterSuggestions onSelect={sendText} />
            )}

            {isWaiting && <TypingBubble label={waitingLabel} />}
          </div>

          <ChatComposer
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
            disabled={status !== "online" || isWaiting}
          />
        </>
      )}
    </div>
  )
}

const STATUS_META: Record<
  DirectLineConnectionStatus,
  { label: string; dotClassName: string }
> = {
  connecting: {
    label: "연결 중...",
    dotClassName: "animate-pulse bg-amber-400",
  },
  online: { label: "온라인", dotClassName: "bg-emerald-500" },
  reconnecting: {
    label: "재연결 중...",
    dotClassName: "animate-pulse bg-amber-400",
  },
  error: { label: "연결 오류", dotClassName: "bg-destructive" },
}

function ChatHeader({
  status,
  onRetry,
}: {
  status: DirectLineConnectionStatus
  onRetry: () => void
}) {
  const meta = STATUS_META[status]

  return (
    <header className="flex items-center justify-between gap-3 border-b bg-background/80 px-4 py-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <Sparkles className="size-5" />
        </div>

        <div>
          <p className="font-display text-base leading-tight font-bold">
            AI 퀘스트 메이커
          </p>
          <p className="text-xs text-muted-foreground">Copilot 에이전트</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {status === "online" ? (
          <Wifi className="size-3.5 text-muted-foreground" />
        ) : (
          <WifiOff className="size-3.5 text-muted-foreground" />
        )}

        <span className={cn("size-2 rounded-full", meta.dotClassName)} />

        <span className="text-xs font-medium text-muted-foreground">
          {meta.label}
        </span>

        {(status === "error" || status === "reconnecting") && (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={onRetry}
            aria-label="다시 연결"
          >
            <RefreshCw className="size-3.5" />
          </Button>
        )}
      </div>
    </header>
  )
}

function ConnectionErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle className="size-6" />
      </div>

      <div className="max-w-sm space-y-1.5">
        <p className="font-semibold">에이전트에 연결하지 못했어요</p>
        <p className="text-sm leading-6 text-muted-foreground">{message}</p>
      </div>

      <Button type="button" onClick={onRetry}>
        <RefreshCw className="mr-1.5 size-4" />
        다시 시도
      </Button>
    </div>
  )
}

function WaitingProgressBar() {
  return (
    <div className="sticky top-0 z-10 -mx-4 -mt-6 mb-2 h-0.5 animate-pulse bg-primary/70 sm:-mx-6" />
  )
}

function MessageListSkeleton() {
  return (
    <div className="space-y-5">
      {[0, 1].map((i) => (
        <div key={i} className="flex gap-3">
          <div className="size-8 shrink-0 animate-pulse rounded-full bg-muted" />
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-3.5 w-2/3 animate-pulse rounded-full bg-muted" />
            <div className="h-3.5 w-1/2 animate-pulse rounded-full bg-muted" />
          </div>
        </div>
      ))}
    </div>
  )
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60"
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </span>
  )
}

function TypingBubble({ label }: { label: string }) {
  return (
    <div className="flex gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Sparkles className="size-4" />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-card px-4 py-3 ring-1 ring-foreground/10">
          <TypingDots />
        </div>

        <p className="px-1 text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  )
}

function StarterSuggestions({
  onSelect,
}: {
  onSelect: (text: string) => void
}) {
  return (
    <div className="mx-auto max-w-md space-y-3 py-4 text-center">
      <p className="text-sm text-muted-foreground">이렇게 물어볼 수 있어요</p>

      <div className="flex flex-wrap justify-center gap-2">
        {STARTER_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onSelect(suggestion)}
            className="rounded-full border bg-card px-3.5 py-2 text-sm transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}

// Bold/italic/link support only — Copilot Studio's plain-text output rarely
// needs more, and this avoids pulling in a full markdown renderer.
const INLINE_PATTERN =
  /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s]+)/g

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let key = 0

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index))

    const [, bold, italic, linkText, linkHref, bareUrl] = match
    if (bold !== undefined) {
      nodes.push(<strong key={key++}>{bold}</strong>)
    } else if (italic !== undefined) {
      nodes.push(<em key={key++}>{italic}</em>)
    } else if (linkText !== undefined) {
      nodes.push(
        <a
          key={key++}
          href={linkHref}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          {linkText}
        </a>
      )
    } else if (bareUrl !== undefined) {
      nodes.push(
        <a
          key={key++}
          href={bareUrl}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          {bareUrl}
        </a>
      )
    }

    lastIndex = index + match[0].length
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

/**
 * Reveals bot replies character-by-character (capped well under a second)
 * instead of popping the full block in at once — the same trick chat
 * products use to make a reply feel like it's arriving, not just appearing.
 */
function useTypewriter(fullText: string, enabled: boolean) {
  const [displayed, setDisplayed] = useState(() => (enabled ? "" : fullText))

  useEffect(() => {
    if (!enabled) return

    const stepMs = 16
    const revealDurationMs = Math.min(900, 250 + fullText.length * 6)
    const steps = Math.max(1, Math.round(revealDurationMs / stepMs))
    const chunkSize = Math.max(1, Math.ceil(fullText.length / steps))

    let cursor = 0
    const interval = window.setInterval(() => {
      cursor += chunkSize
      setDisplayed(fullText.slice(0, cursor))
      if (cursor >= fullText.length) window.clearInterval(interval)
    }, stepMs)

    return () => window.clearInterval(interval)
  }, [fullText, enabled])

  return enabled ? displayed : fullText
}

function MessageBubble({
  message,
  onSuggestionClick,
}: {
  message: ChatMessage
  onSuggestionClick: (text: string) => void
}) {
  const displayedText = useTypewriter(message.text, message.animate)
  const isUser = message.role === "user"

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary text-primary-foreground"
        )}
      >
        {isUser ? <User className="size-4" /> : <Sparkles className="size-4" />}
      </div>

      <div
        className={cn("flex max-w-[80%] flex-col gap-2", isUser && "items-end")}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-6 whitespace-pre-wrap",
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm bg-card text-card-foreground ring-1 ring-foreground/10"
          )}
        >
          {renderInlineMarkdown(displayedText)}
        </div>

        {!isUser &&
          message.suggestedActions &&
          message.suggestedActions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {message.suggestedActions.map((action, index) => (
                <button
                  key={`${message.id}-action-${index}`}
                  type="button"
                  onClick={() =>
                    onSuggestionClick(action.value ?? action.title)
                  }
                  className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  {action.title}
                </button>
              ))}
            </div>
          )}
      </div>
    </div>
  )
}

function ChatComposer({
  value,
  onChange,
  onSubmit,
  onKeyDown,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  onSubmit: (event: FormEvent) => void
  onKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  disabled: boolean
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [value])

  return (
    <form
      onSubmit={onSubmit}
      className="flex items-end gap-2 border-t bg-background px-4 py-3 sm:px-6"
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        rows={1}
        placeholder="궁금한 퀘스트를 물어보세요..."
        className="max-h-40 min-h-9 flex-1 resize-none rounded-xl border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
      />

      <Button
        type="submit"
        size="icon"
        disabled={disabled || !value.trim()}
        aria-label="메시지 보내기"
      >
        <Send className="size-4" />
      </Button>
    </form>
  )
}
