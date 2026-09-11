import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock3,
  Compass,
  Heart,
  Leaf,
  Lightbulb,
  MapPin,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react"

import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const Route = createFileRoute("/_landing/quests/$questId")({
  component: QuestDetailPage,
})

type QuestStep = {
  title: string
  description: string
}

type Quest = {
  id: string
  title: string
  description: string
  category: "탐험" | "관찰" | "창작" | "가족"
  duration: number
  difficulty: "쉬움" | "보통"
  location: "실내" | "야외" | "어디서나"
  reward: number
  goal: string
  materials: string[]
  safetyNotice: string
  parentGuide: string
  steps: QuestStep[]
  icon: typeof Compass
  iconStyle: string
}

const quests: Quest[] = [
  {
    id: "find-signs-of-nature",
    title: "동네의 작은 자연을 찾아라",
    description:
      "동네를 걸으며 계절이 변하고 있다는 증거를 세 가지 찾아보세요.",
    category: "탐험",
    duration: 15,
    difficulty: "쉬움",
    location: "야외",
    reward: 120,
    goal: "주변 환경을 자세히 관찰하고, 자연의 작은 변화를 스스로 발견하는 경험을 만들어요.",
    materials: [
      "사진을 찍을 수 있는 기기",
      "간단한 메모 도구",
      "야외 활동에 편한 복장",
    ],
    safetyNotice:
      "차도나 공사장처럼 위험한 장소에는 접근하지 않고, 정해진 활동 범위 안에서 보호자와 함께 진행해주세요.",
    parentGuide:
      "아이에게 정답을 알려주기보다 무엇이 달라 보이는지 질문해주세요. 아이가 발견한 내용을 자유롭게 설명하도록 기다려주는 것이 중요해요.",
    steps: [
      {
        title: "탐험 장소 정하기",
        description:
          "집 주변, 공원 또는 익숙한 산책길 중 안전하게 활동할 장소를 정해요.",
      },
      {
        title: "계절의 흔적 찾기",
        description:
          "꽃, 나뭇잎, 햇빛, 바람처럼 계절이 변하고 있다는 증거를 세 가지 찾아요.",
      },
      {
        title: "발견한 모습 기록하기",
        description:
          "발견한 것을 사진으로 찍거나 그림과 메모로 자유롭게 기록해요.",
      },
      {
        title: "가장 특별한 발견 고르기",
        description:
          "세 가지 발견 중 가장 흥미로웠던 하나를 고르고 이유를 이야기해요.",
      },
    ],
    icon: Compass,
    iconStyle: "bg-primary/10 text-primary",
  },
  {
    id: "three-leaves",
    title: "서로 다른 나뭇잎 3개 찾기",
    description: "색깔이나 모양이 서로 다른 나뭇잎을 찾아 자세히 관찰해보세요.",
    category: "관찰",
    duration: 10,
    difficulty: "쉬움",
    location: "야외",
    reward: 80,
    goal: "나뭇잎의 모양, 색깔, 크기를 비교하며 관찰력과 표현력을 키워요.",
    materials: [
      "사진을 찍을 수 있는 기기",
      "돋보기 또는 관찰 도구",
      "간단한 메모 도구",
    ],
    safetyNotice:
      "살아 있는 식물의 잎을 억지로 떼지 않고, 바닥에 떨어진 나뭇잎이나 사진을 활용해주세요.",
    parentGuide:
      "나뭇잎이 어떻게 다른지 아이가 직접 표현하도록 도와주세요. 색깔 외에도 가장자리, 잎맥, 크기를 관찰할 수 있어요.",
    steps: [
      {
        title: "첫 번째 나뭇잎 찾기",
        description:
          "주변에서 눈에 띄는 나뭇잎 하나를 찾아 모양과 색깔을 관찰해요.",
      },
      {
        title: "다른 나뭇잎 찾기",
        description:
          "첫 번째 나뭇잎과 모양이나 색깔이 다른 나뭇잎을 두 개 더 찾아요.",
      },
      {
        title: "차이점 비교하기",
        description: "세 나뭇잎의 크기, 색깔, 가장자리 모양과 잎맥을 비교해요.",
      },
      {
        title: "관찰 결과 기록하기",
        description:
          "가장 마음에 드는 나뭇잎을 선택하고 특별하다고 생각한 이유를 남겨요.",
      },
    ],
    icon: Leaf,
    iconStyle: "bg-lime-100 text-lime-700",
  },
  {
    id: "cloud-creature",
    title: "구름 속 상상 동물 그리기",
    description:
      "하늘의 구름을 관찰하고 떠오르는 새로운 동물을 그림으로 표현해요.",
    category: "창작",
    duration: 20,
    difficulty: "쉬움",
    location: "어디서나",
    reward: 100,
    goal: "자연에서 발견한 모양을 새로운 이야기와 이미지로 발전시키며 상상력을 표현해요.",
    materials: [
      "종이 또는 스케치북",
      "연필과 색연필",
      "구름을 볼 수 있는 창가 또는 야외 공간",
    ],
    safetyNotice: "하늘을 관찰할 때 태양을 직접 바라보지 않도록 주의해주세요.",
    parentGuide:
      "그림의 완성도보다 아이가 구름에서 무엇을 발견했는지 듣는 데 집중해주세요. 정해진 동물과 닮지 않아도 괜찮아요.",
    steps: [
      {
        title: "마음에 드는 구름 찾기",
        description:
          "하늘을 천천히 관찰하고 재미있는 모양의 구름 하나를 선택해요.",
      },
      {
        title: "상상 동물 떠올리기",
        description:
          "구름의 모양을 보며 어떤 동물의 얼굴이나 몸처럼 보이는지 상상해요.",
      },
      {
        title: "새로운 동물 그리기",
        description: "구름의 특징을 살려 세상에 없는 새로운 동물을 그려요.",
      },
      {
        title: "이름과 능력 만들기",
        description: "상상 동물의 이름과 특별한 능력, 사는 장소를 정해요.",
      },
    ],
    icon: Palette,
    iconStyle: "bg-amber-100 text-amber-700",
  },
  {
    id: "family-play-interview",
    title: "가족의 어린 시절 놀이 인터뷰",
    description: "가족에게 어릴 때 즐겨 했던 놀이를 묻고 직접 함께 해보세요.",
    category: "가족",
    duration: 25,
    difficulty: "보통",
    location: "실내",
    reward: 150,
    goal: "가족의 어린 시절 경험을 듣고 함께 활동하며 세대 간의 이야기를 새로운 추억으로 연결해요.",
    materials: [
      "질문을 적을 메모 도구",
      "활동 기록용 카메라",
      "선택한 놀이에 필요한 간단한 준비물",
    ],
    safetyNotice:
      "선택한 놀이를 현재 공간에서 안전하게 할 수 있는지 먼저 확인해주세요.",
    parentGuide:
      "어린 시절 놀이의 규칙뿐 아니라 누구와 어디에서 놀았는지도 이야기해주세요. 지금 방식으로 규칙을 바꿔 함께 즐겨도 좋아요.",
    steps: [
      {
        title: "인터뷰할 가족 정하기",
        description: "어린 시절 이야기를 듣고 싶은 가족을 한 명 정해요.",
      },
      {
        title: "어린 시절 놀이 질문하기",
        description: "어떤 놀이를 좋아했는지, 누구와 어디서 했는지 질문해요.",
      },
      {
        title: "놀이 방법 배우기",
        description: "놀이에 필요한 준비물과 규칙을 설명해달라고 요청해요.",
      },
      {
        title: "가족과 함께 체험하기",
        description:
          "현재 환경에 맞게 규칙을 조정하고 가족과 놀이를 직접 해봐요.",
      },
    ],
    icon: Users,
    iconStyle: "bg-sky-100 text-sky-700",
  },
  {
    id: "sound-collection",
    title: "우리 동네 소리 수집가",
    description:
      "주변에서 들리는 세 가지 소리를 찾아 소리의 특징을 기록해보세요.",
    category: "관찰",
    duration: 15,
    difficulty: "보통",
    location: "야외",
    reward: 110,
    goal: "눈으로 보는 것뿐 아니라 귀로 주변 환경을 관찰하고 소리의 특징을 언어로 표현해요.",
    materials: [
      "메모 도구",
      "선택 사항: 소리 녹음 기기",
      "야외 활동에 편한 복장",
    ],
    safetyNotice:
      "도로 주변에서는 소리에 집중하기 전에 차량과 주변 환경을 먼저 확인해주세요.",
    parentGuide:
      "소리의 정답을 알려주기보다 크기, 높낮이, 반복 여부를 질문하며 아이가 직접 표현하도록 도와주세요.",
    steps: [
      {
        title: "조용히 귀 기울이기",
        description: "안전한 장소에서 잠시 멈추고 주변의 소리를 천천히 들어요.",
      },
      {
        title: "서로 다른 소리 찾기",
        description:
          "자연의 소리, 사람의 소리, 사물의 소리 중 세 가지를 찾아요.",
      },
      {
        title: "소리 특징 표현하기",
        description:
          "각 소리가 크거나 작은지, 빠르거나 느린지 말이나 글로 표현해요.",
      },
      {
        title: "가장 특별한 소리 고르기",
        description: "가장 기억에 남는 소리를 선택하고 그 이유를 이야기해요.",
      },
    ],
    icon: Camera,
    iconStyle: "bg-cyan-100 text-cyan-700",
  },
  {
    id: "family-kindness",
    title: "가족을 위한 작은 도움",
    description:
      "오늘 가족에게 필요한 일이 무엇인지 찾아 한 가지를 실천해보세요.",
    category: "가족",
    duration: 10,
    difficulty: "쉬움",
    location: "실내",
    reward: 90,
    goal: "가족의 상황을 관찰하고 스스로 도움을 계획하고 실천하는 경험을 만들어요.",
    materials: ["특별한 준비물 없음", "선택 사항: 활동 기록용 카메라"],
    safetyNotice:
      "뜨거운 물건, 날카로운 도구, 무거운 물건이 필요한 일은 반드시 보호자와 함께해주세요.",
    parentGuide:
      "미리 할 일을 정해주기보다 가족에게 어떤 도움이 필요할지 아이가 직접 관찰하고 선택하도록 기다려주세요.",
    steps: [
      {
        title: "필요한 도움 관찰하기",
        description:
          "가족이 오늘 무엇을 하고 있는지 살펴보고 도움이 필요한 일을 찾아요.",
      },
      {
        title: "도움 한 가지 정하기",
        description:
          "혼자서 안전하게 할 수 있거나 보호자와 함께할 일을 선택해요.",
      },
      {
        title: "직접 실천하기",
        description: "선택한 도움을 끝까지 수행하고 주변을 정리해요.",
      },
      {
        title: "활동 돌아보기",
        description: "누구에게 어떤 도움을 주었고 무엇을 느꼈는지 기록해요.",
      },
    ],
    icon: Heart,
    iconStyle: "bg-rose-100 text-rose-700",
  },
]

function QuestDetailPage() {
  const { questId } = Route.useParams()
  const quest = quests.find((item) => item.id === questId)

  if (!quest) {
    return <QuestNotFound />
  }

  const Icon = quest.icon

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b bg-linear-to-b from-primary/10 via-background to-background">
        <div className="pointer-events-none absolute top-20 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute top-10 -right-24 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:py-12">
          <Link
            to="/quests"
            className={cn(
              buttonVariants({ variant: "ghost", className: "-ml-4" })
            )}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            퀘스트 목록
          </Link>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_22rem]">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${quest.iconStyle}`}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <div>
                  <p className="text-sm font-semibold tracking-wide text-primary">
                    QUEST DETAIL
                  </p>

                  <Badge variant="secondary" className="mt-1">
                    {quest.category} 퀘스트
                  </Badge>
                </div>
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
                {quest.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
                {quest.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <QuestInfoItem icon={Clock3} label={`약 ${quest.duration}분`} />

                <QuestInfoItem icon={MapPin} label={quest.location} />

                <QuestInfoItem
                  icon={Sparkles}
                  label={`난이도 ${quest.difficulty}`}
                />

                <QuestInfoItem
                  icon={Star}
                  label={`경험치 ${quest.reward}`}
                  accent
                />
              </div>
            </div>

            <Card className="border-primary/20 shadow-lg shadow-primary/5">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground">
                  완료 보상
                </p>

                <div className="mt-3 flex items-end justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-7 w-7 fill-amber-400 text-amber-400" />

                    <span className="text-3xl font-bold">{quest.reward}</span>
                  </div>

                  <span className="pb-1 text-sm font-medium text-muted-foreground">
                    XP
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-primary/10 p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                    <p className="text-sm leading-6">
                      퀘스트를 완료하면 경험치와 함께 모험 세계를 성장시킬 수
                      있어요.
                    </p>
                  </div>
                </div>

                <Link
                  to="/app"
                  className={cn(
                    buttonVariants({
                      size: "lg",
                      className: "mt-6 w-full rounded-xl",
                    })
                  )}
                >
                  이 퀘스트 시작하기
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>

                <p className="mt-3 text-center text-xs text-muted-foreground">
                  시작하기 전에 준비물과 안전 안내를 확인해주세요.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-16">
            <section aria-labelledby="quest-goal">
              <SectionHeading
                icon={Compass}
                eyebrow="QUEST GOAL"
                title="이번 퀘스트의 목표"
                id="quest-goal"
              />

              <Card className="mt-6 overflow-hidden border-primary/20">
                <CardContent className="relative p-7 sm:p-8">
                  <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/10" />

                  <p className="relative max-w-3xl text-lg leading-8">
                    {quest.goal}
                  </p>
                </CardContent>
              </Card>
            </section>

            <section aria-labelledby="quest-steps">
              <SectionHeading
                icon={CheckCircle2}
                eyebrow="QUEST STEPS"
                title="이렇게 진행해보세요"
                description="완벽하게 할 필요는 없어요. 아이만의 방법으로 자유롭게 진행해도 괜찮아요."
                id="quest-steps"
              />

              <div className="relative mt-8">
                <div className="absolute top-8 bottom-8 left-6 hidden w-px bg-border sm:block" />

                <div className="space-y-4">
                  {quest.steps.map((step, index) => (
                    <div
                      key={step.title}
                      className="relative flex gap-5 rounded-3xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md sm:ml-6"
                    >
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-bold text-primary-foreground shadow-sm">
                        {index + 1}
                      </div>

                      <div className="pt-0.5">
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

            <section aria-labelledby="quest-complete">
              <div className="relative overflow-hidden rounded-[2rem] bg-[oklch(0.22_0.055_150)] p-8 text-white sm:p-10">
                <div className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-white/10" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-primary/30" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                    <Camera className="h-6 w-6" />
                  </div>

                  <p className="mt-6 text-sm font-semibold text-emerald-300">
                    COMPLETE THE QUEST
                  </p>

                  <h2 id="quest-complete" className="mt-2 text-3xl font-bold">
                    발견한 결과를 기록해보세요
                  </h2>

                  <p className="mt-4 max-w-2xl leading-7 text-white/70">
                    퀘스트를 마친 뒤 사진이나 짧은 글로 결과를 남기면 경험치와
                    새로운 성장 보상을 받을 수 있어요.
                  </p>

                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    <CompletionItem number="01" label="사진 또는 글 기록" />

                    <CompletionItem number="02" label="새로운 발견 설명" />

                    <CompletionItem number="03" label="경험치와 성장 보상" />
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Lightbulb className="h-5 w-5" />
                  </div>

                  <h2 className="font-bold">준비물</h2>
                </div>

                <ul className="mt-5 space-y-3">
                  {quest.materials.map((material) => (
                    <li
                      key={material}
                      className="flex items-start gap-3 text-sm leading-6"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <ShieldCheck className="h-5 w-5" />
                  </div>

                  <h2 className="font-bold">안전 안내</h2>
                </div>

                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {quest.safetyNotice}
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Users className="h-5 w-5" />
                  </div>

                  <h2 className="font-bold">보호자 가이드</h2>
                </div>

                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {quest.parentGuide}
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}

type QuestInfoItemProps = {
  icon: typeof Clock3
  label: string
  accent?: boolean
}

function QuestInfoItem({
  icon: Icon,
  label,
  accent = false,
}: QuestInfoItemProps) {
  return (
    <div
      className={
        accent
          ? "flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-2 text-sm font-medium text-amber-700"
          : "flex items-center gap-2 rounded-full border bg-background/80 px-3.5 py-2 text-sm font-medium text-muted-foreground"
      }
    >
      <Icon className={accent ? "h-4 w-4 fill-current" : "h-4 w-4"} />

      {label}
    </div>
  )
}

type SectionHeadingProps = {
  icon: typeof Compass
  eyebrow: string
  title: string
  description?: string
  id: string
}

function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Icon className="h-4 w-4" />
        {eyebrow}
      </div>

      <h2 id={id} className="mt-3 text-3xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}

type CompletionItemProps = {
  number: string
  label: string
}

function CompletionItem({ number, label }: CompletionItemProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <span className="text-xs font-semibold text-emerald-300">{number}</span>

      <p className="mt-2 text-sm font-semibold">{label}</p>
    </div>
  )
}

function QuestNotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <Compass className="h-8 w-8 text-muted-foreground" />
      </div>

      <p className="mt-6 text-sm font-semibold text-primary">QUEST NOT FOUND</p>

      <h1 className="mt-3 text-3xl font-bold">퀘스트를 찾을 수 없어요</h1>

      <p className="mt-4 max-w-md leading-7 text-muted-foreground">
        삭제되었거나 존재하지 않는 퀘스트예요.
        <br />
        퀘스트 목록에서 새로운 모험을 찾아보세요.
      </p>

      <Link to="/quests" className={cn(buttonVariants({ className: "mt-8" }))}>
        <ArrowLeft className="mr-1 h-4 w-4" />
        돌아가기
      </Link>
    </main>
  )
}
