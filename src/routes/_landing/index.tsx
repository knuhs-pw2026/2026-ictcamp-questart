import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Clock3,
  Compass,
  Heart,
  Leaf,
  LockKeyhole,
  Map,
  Medal,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Trophy,
  Users,
  WandSparkles,
} from "lucide-react"

import { cn } from "cn"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const Route = createFileRoute("/_landing/")({
  component: RouteComponent,
})

const questCategories = [
  {
    title: "탐험 퀘스트",
    description: "집과 동네에서 새로운 장소와 사물을 발견해요.",
    example: "동네에서 가장 오래된 나무 찾아보기",
    icon: Compass,
    color: "bg-primary/10 text-primary",
    borderColor: "border-primary/20",
  },
  {
    title: "관찰 퀘스트",
    description: "평소 지나쳤던 작은 변화를 자세히 관찰해요.",
    example: "서로 다른 모양의 나뭇잎 3개 찾기",
    icon: Leaf,
    color: "bg-lime-100 text-lime-700",
    borderColor: "border-lime-200",
  },
  {
    title: "창작 퀘스트",
    description: "발견한 것에 상상력을 더해 작품을 만들어요.",
    example: "구름을 보고 새로운 동물 그리기",
    icon: Palette,
    color: "bg-amber-100 text-amber-700",
    borderColor: "border-amber-200",
  },
  {
    title: "가족 퀘스트",
    description: "가족과 함께 이야기하고 추억을 만들어요.",
    example: "가족에게 어린 시절 놀이 물어보기",
    icon: Heart,
    color: "bg-sky-100 text-sky-700",
    borderColor: "border-sky-200",
  },
]

const questSteps = [
  {
    number: "01",
    title: "AI 퀘스트 발견",
    description: "관심사와 주변 환경에 맞는 오늘의 퀘스트를 받아요.",
    icon: WandSparkles,
  },
  {
    number: "02",
    title: "현실에서 행동",
    description: "화면을 벗어나 직접 관찰하고 만들고 움직여요.",
    icon: Compass,
  },
  {
    number: "03",
    title: "결과 기록",
    description: "사진과 짧은 이야기로 나만의 발견을 남겨요.",
    icon: Camera,
  },
  {
    number: "04",
    title: "나만의 세계 성장",
    description: "경험치와 보상을 받고 모험 세계를 성장시켜요.",
    icon: Trophy,
  },
]

function RouteComponent() {
  return (
    <div className="min-h-screen bg-background *:scroll-mt-12">
      {/* Hero */}
      <section
        id="hero"
        className="relative overflow-hidden border-b bg-linear-to-b from-primary/5 via-background to-background dark:from-primary/30"
      >
        <div className="pointer-events-none absolute top-32 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute top-12 -right-24 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-200/25 blur-3xl" />

        <div className="container mx-auto px-6 py-24 lg:max-w-5xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-primary" />
              대화에서 끝나지 않는 행동 중심 AI
            </div>

            <h1 className="text-5xl leading-tight font-bold tracking-tight md:text-7xl">
              아이의 하루를
              <br />
              <span className="text-primary">흥미진진한 퀘스트로</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl font-display text-lg text-muted-foreground">
              Questart는 AI가 아이에게 현실 세계의 탐험, 관찰, 창작 퀘스트를
              제안하고 아이의 행동이 나만의 세계를 성장시키는 새로운 AI
              경험입니다.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" />
                아이 맞춤 퀘스트
              </span>

              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" />
                현실 활동 중심
              </span>

              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-500" />
                보호자 관리
              </span>
            </div>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/app"
                className={cn(
                  buttonVariants({
                    size: "lg",
                    className: "h-10 items-center px-4 leading-3",
                  })
                )}
              >
                시작하기
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>

              <Link
                to="/quests"
                className={cn(
                  buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className: "h-10 items-center px-4 leading-3",
                  })
                )}
              >
                퀘스트 살펴보기
                <Compass className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* <div className="mx-auto mt-20 max-w-5xl">
            <div className="rounded-3xl border bg-card p-8 shadow-xl">
              <img src="https://placehold.co/1200x700" />
            </div>
          </div> */}

          <div className="relative mx-auto mt-20 max-w-5xl">
            <div className="absolute top-16 -left-8 hidden -rotate-6 rounded-2xl border bg-white p-4 shadow-lg lg:block dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Medal className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">새로운 배지</p>
                  <p className="text-sm font-semibold">꼬마 관찰자</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-16 z-10 hidden rotate-3 rounded-2xl border bg-white p-4 shadow-lg lg:block dark:bg-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Trees className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">월드 성장</p>
                  <p className="text-sm font-semibold">새싹이 자랐어요!</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-card shadow-2xl shadow-primary/10">
              <div className="flex items-center justify-between border-b px-5 py-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>

                <div className="rounded-full bg-muted px-4 py-1.5 text-xs text-muted-foreground">
                  오늘의 모험
                </div>

                <div className="w-14" />
              </div>

              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-6 sm:p-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-primary">
                        오늘의 추천 퀘스트
                      </p>
                      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                        동네의 작은 봄을 찾아라!
                      </h2>
                    </div>

                    <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:flex">
                      <Compass className="h-7 w-7" />
                    </div>
                  </div>

                  <p className="mt-4 leading-7 text-muted-foreground">
                    밖으로 나가 봄이 시작되었다는 증거를 세 가지 찾아보세요.
                    사진을 찍거나 그림으로 남겨도 좋아요.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-medium text-emerald-700">
                      관찰력
                    </span>

                    <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-medium text-blue-700">
                      야외 활동
                    </span>

                    <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-700">
                      약 15분
                    </span>
                  </div>

                  <div className="mt-8 rounded-2xl border bg-muted/40 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">완료 보상</span>

                      <span className="flex items-center gap-1 font-semibold text-amber-600">
                        <Star className="h-4 w-4 fill-current" />
                        경험치 120
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="bg-linear-to-from-primary h-full w-2/3 rounded-full to-emerald-400" />
                    </div>
                  </div>

                  <Button className="mt-6 h-10 w-full rounded-xl">
                    이 퀘스트 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                <div className="relative min-h-80 overflow-hidden bg-linear-to-br from-sky-100 via-emerald-50 to-amber-50 p-8 dark:from-sky-950 dark:via-emerald-950/50 dark:to-amber-950/40">
                  <div className="absolute top-8 left-8 flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-medium shadow-sm backdrop-blur dark:bg-background/80">
                    <Map className="h-4 w-4 text-emerald-600" />
                    나의 모험 세계
                  </div>

                  <div className="absolute bottom-0 left-1/2 h-52 w-72 -translate-x-1/2 rounded-t-[50%] bg-emerald-300/70 shadow-[0_-20px_60px_rgba(74,222,128,0.25)]" />

                  <div className="absolute bottom-28 left-1/2 -translate-x-1/2">
                    <div className="relative">
                      <Trees className="h-28 w-28 text-emerald-700" />

                      <Sparkles className="absolute top-0 -right-7 h-7 w-7 text-amber-500" />

                      <Sparkles className="absolute top-8 -left-5 h-5 w-5 text-violet-500" />
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-1/2 w-[calc(100%-3rem)] -translate-x-1/2 rounded-2xl border border-white/60 bg-white/75 p-4 text-center shadow-lg backdrop-blur dark:border-white/10 dark:bg-background/70">
                    <p className="text-sm font-semibold">별빛 마을 · 레벨 4</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      다음 퀘스트를 완료하면 새로운 나무가 열려요
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-foreground text-background">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-4 text-sm lg:max-w-5xl">
          <span className="flex items-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 text-amber-400" />
            지금 시작할 수 있는 퀘스트
          </span>

          <span className="text-background/70">색깔이 다른 나뭇잎 찾기</span>

          <span className="hidden text-background/30 sm:inline">•</span>

          <span className="text-background/70">
            가족의 어린 시절 놀이 알아보기
          </span>

          <span className="hidden text-background/30 lg:inline">•</span>

          <span className="hidden text-background/70 lg:inline">
            구름 속 동물 그려보기
          </span>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="container mx-auto scroll-mt-20 px-6 py-24 lg:max-w-5xl"
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Compass className="h-6 w-6" />
          </div>

          <p className="text-sm font-semibold tracking-widest text-primary">
            QUEST COLLECTION
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            오늘은 어떤 모험을 시작할까요?
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            공부를 위한 문제가 아니라, 아이가 직접 주변을 발견하고 표현할 수
            있는 현실 속 활동을 제안합니다.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {questCategories.map((quest) => {
            const Icon = quest.icon

            return (
              <Card
                key={quest.title}
                className={`group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${quest.borderColor}`}
              >
                <CardContent className="p-0">
                  <div className="flex h-full flex-col p-7 sm:p-8">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${quest.color}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold">{quest.title}</h3>

                    <p className="mt-2 leading-6 text-muted-foreground">
                      {quest.description}
                    </p>

                    <div className="mt-6 rounded-2xl bg-muted/60 p-4">
                      <p className="text-xs font-medium text-muted-foreground">
                        퀘스트 예시
                      </p>

                      <p className="mt-1.5 text-sm font-semibold">
                        “{quest.example}”
                      </p>
                    </div>

                    <Link
                      to="/quests"
                      className={cn(
                        buttonVariants({
                          variant: "ghost",
                          className:
                            "mt-5 flex items-center text-sm font-medium text-primary",
                        })
                      )}
                    >
                      퀘스트 살펴보기
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 overflow-hidden bg-[oklch(0.22_0.055_150)] py-24 text-white"
      >
        <div className="container mx-auto px-6 lg:max-w-5xl">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold text-violet-300">
                HOW IT WORKS
              </p>

              <h2 className="mt-3 text-3xl leading-tight font-bold sm:text-4xl">
                대화가 끝나면,
                <br />
                진짜 모험이 시작돼요
              </h2>

              <p className="mt-5 max-w-md leading-7 text-slate-300">
                Questart는 화면 안에서 대화를 이어가는 대신 아이가 현실에서
                행동하도록 돕고, 행동의 결과를 새로운 성장으로 연결합니다.
              </p>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                    <Trophy className="h-6 w-6" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">하나의 퀘스트가</p>
                    <p className="font-semibold">
                      경험, 기록, 보상으로 이어져요
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {questSteps.map((step) => {
                const Icon = step.icon

                return (
                  <div
                    key={step.number}
                    className="relative flex gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10 sm:ml-6"
                  >
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-xl">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-violet-300">
                        STEP {step.number}
                      </p>

                      <h3 className="mt-1 text-lg font-bold">{step.title}</h3>

                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Difference */}
      {/* Difference */}
      <section
        id="difference"
        className="container mx-auto px-6 py-24 lg:max-w-5xl"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold">기존 AI와 무엇이 다를까요?</h2>

          <div className="mt-12 overflow-hidden rounded-3xl border">
            <div className="grid md:grid-cols-2">
              <div className="bg-muted/40 p-8 sm:p-10">
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  일반적인 어린이 AI
                </span>

                <h3 className="mt-6 text-2xl font-bold">
                  화면 안에서 계속 대화해요
                </h3>

                <div className="mt-8 space-y-4">
                  <div className="rounded-2xl border bg-background p-4 text-sm text-muted-foreground">
                    아이가 질문해요
                  </div>

                  <div className="text-center text-muted-foreground">↓</div>

                  <div className="rounded-2xl border bg-background p-4 text-sm text-muted-foreground">
                    AI가 답변해요
                  </div>

                  <div className="text-center text-muted-foreground">↓</div>

                  <div className="rounded-2xl border bg-background p-4 text-sm text-muted-foreground">
                    다시 질문하거나 대화를 끝내요
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden bg-primary p-8 text-primary-foreground sm:p-10">
                <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-amber-300/15" />

                <div className="relative">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    Questart
                  </span>

                  <h3 className="mt-6 text-2xl font-bold">
                    AI의 제안이 현실 행동으로 이어져요
                  </h3>

                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {["퀘스트 발견", "현실 행동", "결과 기록", "세계 성장"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                        >
                          <span className="text-xs text-white/70">
                            0{index + 1}
                          </span>

                          <p className="mt-2 text-sm font-semibold">{item}</p>
                        </div>
                      )
                    )}
                  </div>

                  <p className="mt-6 text-sm leading-6 text-white/80">
                    아이가 AI를 수동적으로 시청하는 사용자가 아니라, 현실에서
                    직접 움직이고 발견하는 모험가가 됩니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 보호자 신뢰 */}
      <section
        id="for-parents"
        className="border-y bg-emerald-50/50 py-24 dark:bg-emerald-950/10"
      >
        <div className="container mx-auto px-6 lg:max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <p className="mt-6 text-sm font-semibold text-emerald-700">
                FOR PARENTS
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                아이에게는 모험,
                <br />
                보호자에게는 안심
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                보호자는 아이가 어떤 퀘스트를 수행했고 무엇을 발견했는지 확인할
                수 있습니다. 활동 시간과 난이도도 아이에게 맞게 관리할 수
                있어요.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="p-6">
                  <LockKeyhole className="h-6 w-6 text-emerald-600" />

                  <h3 className="mt-5 font-bold">안전한 활동 제안</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    연령과 활동 환경을 고려해 적절한 퀘스트를 제안합니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Clock3 className="h-6 w-6 text-blue-600" />

                  <h3 className="mt-5 font-bold">활동 시간 관리</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    실내외 활동과 권장 시간을 보호자가 확인할 수 있습니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <BookOpen className="h-6 w-6 text-violet-600" />

                  <h3 className="mt-5 font-bold">성장 기록</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    아이가 발견하고 표현한 활동을 하나의 기록으로 모아봅니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Users className="h-6 w-6 text-rose-600" />

                  <h3 className="mt-5 font-bold">가족 함께하기</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    보호자가 함께할 수 있는 가족 퀘스트도 제공합니다.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="start" className="scroll-mt-20 px-6 py-24">
        <div className="relative container mx-auto overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary via-emerald-600 to-teal-700 px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20 lg:max-w-5xl">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-emerald-300/15" />

          <Sparkles className="absolute top-12 left-[12%] h-7 w-7 text-amber-300" />
          <Star className="absolute right-[14%] bottom-14 h-6 w-6 fill-amber-300 text-amber-300" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Compass className="h-7 w-7" />
            </div>

            <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-5xl">
              오늘의 평범한 하루를
              <br />첫 번째 퀘스트로 바꿔보세요
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
              작은 발견 하나가 아이만의 이야기와 세계를 성장시킵니다.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/app"
                className={cn(
                  buttonVariants({
                    size: "lg",
                    variant: "secondary",
                    className:
                      "h-10 rounded-xl bg-white px-7 text-primary hover:bg-white/90",
                  })
                )}
              >
                무료로 첫 퀘스트 시작
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                to="/parents"
                className={cn(
                  buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className:
                      "h-10 rounded-xl border-white/30 bg-white/10 px-7 text-white hover:bg-white/20 hover:text-white",
                  })
                )}
              >
                보호자용 안내 보기
              </Link>
            </div>

            <p className="mt-5 text-xs text-white/70">
              별도의 결제 없이 첫 번째 퀘스트를 체험할 수 있어요.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
