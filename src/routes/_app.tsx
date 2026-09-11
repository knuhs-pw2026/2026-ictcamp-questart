import { createFileRoute, Outlet } from "@tanstack/react-router"
import {
  CheckCircle2,
  Compass,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react"

export const Route = createFileRoute("/_app")({
  component: AppLayout,
})

const benefits = [
  {
    icon: Compass,
    text: "AI가 제안하는 맞춤형 현실 퀘스트",
  },
  {
    icon: Leaf,
    text: "관찰과 창작으로 만드는 새로운 경험",
  },
  {
    icon: Star,
    text: "활동할수록 성장하는 나만의 세계",
  },
]

function AppLayout() {
  return (
    <div className="relative min-h-dvh bg-[oklch(0.18_0.04_150)] xl:h-dvh xl:overflow-hidden">
      <MarketingPanel />
      <AppFrame />
    </div>
  )
}

function MarketingPanel() {
  return (
    <aside className="relative hidden overflow-hidden xl:flex xl:flex-col">
      <div className="pointer-events-none absolute top-20 -left-32 size-112 rounded-full bg-primary/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 size-96 rounded-full bg-amber-300/10 blur-3xl" />
      <div className="pointer-events-none absolute top-[18%] right-[12%] size-28 rotate-12 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur" />
      <div className="pointer-events-none absolute bottom-[16%] left-[8%] size-20 -rotate-12 rounded-[1.5rem] border border-white/10 bg-white/5 backdrop-blur" />

      <div className="relative z-10 flex h-full flex-col px-10 py-8 xl:px-16 xl:py-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5" />
            </div>

            <span className="mt-1 font-display text-2xl font-bold tracking-tight">
              Questart
            </span>
          </div>
        </div>

        <div className="my-auto max-w-2xl py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-200 backdrop-blur">
            <Sparkles className="size-4" />
            AI가 만드는 현실 속 모험
          </div>

          <h1 className="mt-7 text-5xl leading-[1.12] font-bold tracking-tight text-white xl:text-6xl">
            화면을 벗어나
            <br />
            오늘의 모험을
            <br />
            <span className="text-emerald-300">시작해보세요</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
            Questart는 아이의 관심사에 맞는 현실 속 퀘스트를 제안하고, 관찰과
            행동의 결과를 하나의 성장 이야기로 연결합니다.
          </p>

          <div className="mt-10 space-y-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.text}
                  className="flex items-center gap-4 text-white/80"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon className="size-5 text-emerald-300" />
                  </div>

                  <span className="font-medium">{benefit.text}</span>
                </div>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-white/50">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-300" />
              행동 중심 AI
            </span>

            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-300" />
              보호자 안전 안내
            </span>
          </div>
        </div>

        <p className="pt-15 font-display text-sm text-white/35">
          © {new Date().getFullYear()} Questart. Trust every little adventure.
        </p>
      </div>
    </aside>
  )
}

function AppFrame() {
  return (
    <main className="absolute top-0 right-0 bottom-0 left-0 z-10 min-w-107.5 overflow-y-auto bg-background xl:right-[20%] xl:left-[50%]">
      <Outlet />
    </main>
  )
}
