import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Compass,
  Heart,
  Lightbulb,
  LockKeyhole,
  MessageCircleQuestion,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Users,
} from "lucide-react"

import { cn } from "cn"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const Route = createFileRoute("/_landing/parents")({
  component: ParentsPage,
})

const benefits = [
  {
    title: "화면 밖 행동 유도",
    description:
      "AI와 대화만 이어가는 것이 아니라 관찰, 창작, 탐험과 같은 현실 활동으로 연결합니다.",
    icon: Compass,
    iconStyle: "bg-primary/10 text-primary",
  },
  {
    title: "자기주도적 선택",
    description:
      "아이가 관심 있는 퀘스트를 직접 고르고, 자신만의 방법으로 수행하도록 돕습니다.",
    icon: Lightbulb,
    iconStyle: "bg-amber-100 text-amber-700",
  },
  {
    title: "경험 중심 성장",
    description:
      "점수나 정답보다 발견한 내용과 표현 과정, 실제 행동 경험을 중요하게 생각합니다.",
    icon: Brain,
    iconStyle: "bg-sky-100 text-sky-700",
  },
  {
    title: "가족의 추억 기록",
    description:
      "아이의 사진과 이야기, 가족이 함께한 활동을 하나의 성장 기록으로 모을 수 있습니다.",
    icon: Heart,
    iconStyle: "bg-rose-100 text-rose-700",
  },
]

const parentFeatures = [
  {
    title: "아이에게 맞는 퀘스트",
    description:
      "아이의 연령과 관심사, 활동 장소와 가능한 시간을 고려해 적절한 퀘스트를 탐색합니다.",
    icon: Sparkles,
  },
  {
    title: "활동 내용 미리 확인",
    description:
      "퀘스트를 시작하기 전에 목표, 준비물, 예상 시간과 안전 안내를 확인할 수 있습니다.",
    icon: ShieldCheck,
  },
  {
    title: "활동 기록 확인",
    description:
      "아이가 완료한 퀘스트와 남긴 사진 또는 글을 통해 새로운 발견을 함께 살펴볼 수 있습니다.",
    icon: BookOpen,
  },
  {
    title: "가족 퀘스트 참여",
    description:
      "인터뷰, 도움 주기, 함께 만들기처럼 온 가족이 참여할 수 있는 활동도 제공합니다.",
    icon: Users,
  },
  {
    title: "활동 시간 관리",
    description:
      "짧은 일상 퀘스트부터 주말 가족 활동까지 상황에 맞는 소요 시간을 확인할 수 있습니다.",
    icon: Clock3,
  },
  {
    title: "성장 과정 살펴보기",
    description:
      "완료 횟수뿐 아니라 아이가 어떤 활동에 관심을 보이고 무엇을 표현했는지 확인합니다.",
    icon: BarChart3,
  },
]

const safetyPrinciples = [
  {
    title: "연령과 환경 고려",
    description:
      "아이의 연령과 실내외 환경을 고려하여 이해하고 수행할 수 있는 활동을 제안합니다.",
  },
  {
    title: "위험 행동 최소화",
    description:
      "차도, 공사장, 낯선 장소처럼 위험할 수 있는 환경을 피하도록 안전 안내를 제공합니다.",
  },
  {
    title: "보호자 동행 안내",
    description:
      "야외 이동이나 도구 사용이 필요한 활동은 보호자의 확인 또는 동행이 필요함을 알립니다.",
  },
  {
    title: "개인정보 보호",
    description:
      "아이의 기록을 다룰 때 필요한 정보만 사용하고 보호자가 관리할 수 있는 구조를 지향합니다.",
  },
]

const journeySteps = [
  {
    number: "01",
    title: "보호자가 활동 조건을 확인해요",
    description:
      "활동 장소, 예상 시간, 준비물과 보호자 동행 필요 여부를 먼저 확인합니다.",
  },
  {
    number: "02",
    title: "아이가 퀘스트를 선택해요",
    description:
      "탐험, 관찰, 창작, 가족 활동 중 관심 있는 퀘스트를 직접 선택합니다.",
  },
  {
    number: "03",
    title: "현실에서 직접 행동해요",
    description:
      "화면을 잠시 벗어나 주변을 관찰하고 만들고 가족과 함께 활동합니다.",
  },
  {
    number: "04",
    title: "결과와 경험을 기록해요",
    description:
      "사진이나 글로 발견을 남기고 보호자와 함께 경험을 이야기합니다.",
  },
]

const faqs = [
  {
    question: "Questart는 일반적인 어린이 AI 서비스와 무엇이 다른가요?",
    answer:
      "일반적인 AI 대화 서비스가 질문과 답변에 집중한다면, Questart는 AI가 현실에서 수행할 퀘스트를 제안하고 아이가 직접 행동한 결과를 기록하도록 돕습니다. 서비스의 중심은 대화 시간이 아니라 실제 경험입니다.",
  },
  {
    question: "보호자가 항상 함께해야 하나요?",
    answer:
      "퀘스트의 장소와 난이도에 따라 달라집니다. 실내에서 혼자 진행할 수 있는 간단한 활동도 있고, 야외 이동이나 도구 사용으로 보호자의 확인 또는 동행이 필요한 활동도 있습니다. 각 상세 페이지에서 관련 안내를 확인할 수 있습니다.",
  },
  {
    question: "아이의 결과물은 어떻게 기록하나요?",
    answer:
      "퀘스트를 완료한 뒤 사진이나 짧은 글로 발견한 내용과 느낀 점을 남기는 방식으로 구성할 수 있습니다. MVP에서는 텍스트와 이미지 기록을 우선 지원하는 방향이 적합합니다.",
  },
  {
    question: "교육용 문제를 풀거나 점수를 받는 서비스인가요?",
    answer:
      "문제 풀이와 정답 중심의 학습 서비스가 아닙니다. 아이가 주변을 관찰하고 직접 시도하며 자신만의 방식으로 표현하는 경험을 중요하게 생각합니다. 경험치는 참여 동기를 높이기 위한 보상 요소입니다.",
  },
  {
    question: "어떤 종류의 퀘스트가 제공되나요?",
    answer:
      "동네와 자연을 탐색하는 탐험 퀘스트, 사물과 환경을 자세히 살펴보는 관찰 퀘스트, 그림이나 이야기로 표현하는 창작 퀘스트, 가족과 함께하는 가족 퀘스트로 구성됩니다.",
  },
]

function ParentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <ParentsHero />

      <main>
        <WhyQuestartSection />
        <ParentFeaturesSection />
        <SafetySection />
        <JourneySection />
        <FaqSection />
        <ParentCta />
      </main>
    </div>
  )
}

function ParentsHero() {
  return (
    <section className="relative overflow-hidden border-b bg-linear-to-b from-primary/10 via-background to-background">
      <div className="pointer-events-none absolute top-20 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute top-12 -right-24 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1fr_0.9fr] lg:py-28">
        <div>
          <Badge
            variant="outline"
            className="h-6 gap-2 rounded-full border-primary/20 bg-background/80 px-4 py-2 text-primary shadow-sm backdrop-blur"
          >
            <ShieldCheck className="h-4 w-4" />
            보호자를 위한 Questart 안내
          </Badge>

          <h1 className="mt-6 text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
            아이에게는 모험,
            <br />
            <span className="text-primary">보호자에게는 안심</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Questart는 아이가 AI와 계속 대화하도록 만드는 대신, 현실에서
            관찰하고 움직이고 표현하도록 돕는 행동 중심 퀘스트 서비스입니다.
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              현실 활동 중심
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              퀘스트별 안전 안내
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              가족 참여 활동
            </span>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/quests"
              className={cn(
                buttonVariants({
                  size: "lg",
                  className: "h-10 items-center rounded-xl px-4",
                })
              )}
            >
              퀘스트 살펴보기
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>

            <Button
              type="button"
              size="lg"
              variant="outline"
              className="h-10 items-center rounded-xl px-4"
              onClick={() => {
                document.getElementById("safety")?.scrollIntoView({
                  behavior: "smooth",
                })
              }}
            >
              안전 원칙 확인하기
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute top-14 -left-6 hidden -rotate-3 rounded-2xl border bg-background p-4 shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Star className="h-5 w-5 fill-current" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">오늘의 발견</p>
                <p className="text-sm font-semibold">새로운 기록 3개</p>
              </div>
            </div>
          </div>

          <Card className="overflow-hidden border-primary/20 shadow-2xl shadow-primary/10">
            <CardContent className="p-0">
              <div className="border-b bg-primary px-6 py-5 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-primary-foreground/70">
                      이번 주 모험
                    </p>
                    <p className="mt-1 text-xl font-bold">아이의 활동 기록</p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                    <Trees className="h-6 w-6" />
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">주간 퀘스트</span>
                    <span className="text-primary">3개 완료</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-3/4 rounded-full bg-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <ParentSummaryItem value="45분" label="활동 시간" />
                  <ParentSummaryItem value="3개" label="새로운 발견" />
                  <ParentSummaryItem value="320" label="획득 경험치" />
                </div>

                <div className="rounded-2xl border bg-muted/30 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        이번 주 성장 이야기
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        자연 관찰과 그림으로 표현하는 활동에 관심을 보였어요.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="absolute -right-4 -bottom-6 hidden rotate-3 rounded-2xl border bg-background p-4 shadow-xl sm:block">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-primary" />

              <div>
                <p className="text-xs text-muted-foreground">활동 확인</p>
                <p className="text-sm font-semibold">안전 안내 제공</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyQuestartSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold tracking-widest text-primary">
          WHY QUESTART
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          AI를 보는 시간보다
          <br className="hidden sm:block" />
          아이가 직접 경험하는 시간을 늘려요
        </h2>

        <p className="mt-5 leading-7 text-muted-foreground">
          Questart의 목표는 아이를 화면에 오래 머무르게 하는 것이 아닙니다. AI의
          제안을 현실 속 행동과 발견으로 연결하는 새로운 경험을 제공합니다.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <Card
              key={benefit.title}
              className="transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
            >
              <CardContent className="p-7">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${benefit.iconStyle}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold">{benefit.title}</h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

function ParentFeaturesSection() {
  return (
    <section className="border-y bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-widest text-primary">
              FOR PARENTS
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              보호자가 아이의 모험을
              <br />
              함께 이해할 수 있도록
            </h2>
          </div>

          <p className="max-w-xl leading-7 text-muted-foreground lg:justify-self-end">
            단순히 완료 횟수만 보여주는 것이 아니라 어떤 활동에 참여했고, 무엇을
            발견하고 표현했는지 함께 돌아볼 수 있는 경험을 지향합니다.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {parentFeatures.map((feature) => {
            const Icon = feature.icon

            return (
              <Card key={feature.title} className="bg-background">
                <CardContent className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SafetySection() {
  return (
    <section
      id="safety"
      className="scroll-mt-24 bg-[oklch(0.22_0.055_150)] py-24 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-widest text-emerald-300">
            SAFETY FIRST
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            재미있는 활동보다
            <br />
            안전한 활동이 먼저예요
          </h2>

          <p className="mt-5 max-w-lg leading-7 text-white/70">
            아이가 현실에서 행동하는 서비스인 만큼, 활동 조건과 주변 환경을
            확인할 수 있도록 퀘스트별 안전 안내를 함께 제공합니다.
          </p>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <LockKeyhole className="mt-1 h-6 w-6 shrink-0 text-emerald-300" />

              <div>
                <h3 className="font-bold">보호자 확인 권장</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  야외 이동, 도구 사용 또는 다른 사람과의 활동이 포함된 퀘스트는
                  시작 전에 보호자가 내용을 확인하는 구조를 우선합니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {safetyPrinciples.map((principle, index) => (
            <div
              key={principle.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <span className="text-xs font-semibold text-emerald-300">
                0{index + 1}
              </span>

              <h3 className="mt-4 text-lg font-bold">{principle.title}</h3>

              <p className="mt-3 text-sm leading-6 text-white/70">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function JourneySection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold tracking-widest text-primary">
          FAMILY JOURNEY
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          보호자와 아이는 이렇게 이용해요
        </h2>

        <p className="mt-5 leading-7 text-muted-foreground">
          보호자가 모든 과정을 대신하는 것이 아니라, 아이가 안전하게 선택하고
          행동할 수 있도록 필요한 부분에서 함께합니다.
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-4xl">
        <div className="absolute top-10 bottom-10 left-6 hidden w-px bg-border sm:block" />

        <div className="space-y-5">
          {journeySteps.map((step) => (
            <div
              key={step.number}
              className="relative flex gap-5 rounded-3xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md sm:ml-6"
            >
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-bold text-primary-foreground shadow-sm">
                {step.number}
              </div>

              <div>
                <h3 className="text-lg font-bold">{step.title}</h3>

                <p className="mt-2 leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section className="border-y bg-primary/5 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <MessageCircleQuestion className="h-6 w-6" />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-widest text-primary">
            FAQ
          </p>

          <h2 className="mt-3 text-3xl font-bold">보호자가 자주 묻는 질문</h2>

          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Questart의 활동 방식과 보호자의 역할에 관한 주요 내용을
            확인해보세요.
          </p>
        </div>

        <Accordion multiple className="w-full gap-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="border-primary/15"
            >
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="mb-4 pr-6 text-sm leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

function ParentCta() {
  return (
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-6 py-16 text-center text-primary-foreground shadow-2xl shadow-primary/20 sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -right-20 -bottom-28 h-72 w-72 rounded-full bg-amber-300/15" />

        <Sparkles className="absolute top-12 left-[12%] h-7 w-7 text-amber-300" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Compass className="h-7 w-7" />
          </div>

          <h2 className="mt-7 text-3xl leading-tight font-bold sm:text-5xl">
            어떤 활동인지 먼저
            <br />
            직접 살펴보세요
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-primary-foreground/80">
            소요 시간, 활동 장소, 준비물과 안전 안내를 확인하고 아이에게 맞는 첫
            번째 퀘스트를 선택할 수 있습니다.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/quests"
              className={cn(
                buttonVariants({
                  size: "lg",
                  variant: "secondary",
                  className:
                    "ounded-xl bg-white px-7 text-primary hover:bg-white/90",
                })
              )}
            >
              퀘스트 살펴보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

type ParentSummaryItemProps = {
  value: string
  label: string
}

function ParentSummaryItem({ value, label }: ParentSummaryItemProps) {
  return (
    <div className="rounded-xl bg-muted/60 px-3 py-4 text-center">
      <p className="font-bold text-primary">{value}</p>

      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
