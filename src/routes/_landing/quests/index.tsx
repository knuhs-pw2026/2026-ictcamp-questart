import { useMemo, useState } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"

import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock3,
  Compass,
  Heart,
  Leaf,
  MapPin,
  Palette,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react"

import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export const Route = createFileRoute("/_landing/quests/")({
  component: QuestsPage,
})

type QuestCategory = "전체" | "탐험" | "관찰" | "창작" | "가족"

type Quest = {
  id: string
  title: string
  description: string
  category: Exclude<QuestCategory, "전체">
  duration: number
  difficulty: "쉬움" | "보통"
  location: "실내" | "야외" | "어디서나"
  reward: number
  icon: typeof Compass
  iconStyle: string
  featured?: boolean
}

const categories: QuestCategory[] = ["전체", "탐험", "관찰", "창작", "가족"]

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
    icon: Compass,
    iconStyle: "bg-primary/10 text-primary",
    featured: true,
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
    icon: Heart,
    iconStyle: "bg-rose-100 text-rose-700",
  },
]

function QuestsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<QuestCategory>("전체")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredQuests = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return quests.filter((quest) => {
      const matchesCategory =
        selectedCategory === "전체" || quest.category === selectedCategory

      const matchesSearch =
        normalizedQuery.length === 0 ||
        quest.title.toLowerCase().includes(normalizedQuery) ||
        quest.description.toLowerCase().includes(normalizedQuery)

      return matchesCategory && matchesSearch
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="pointer-events-none absolute top-10 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute top-16 -right-20 h-72 w-72 rounded-full bg-amber-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-primary" />
              오늘의 새로운 모험
            </div>

            <h1 className="mt-6 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              어떤 퀘스트를
              <br />
              시작해볼까요?
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              주변을 관찰하고, 직접 움직이고, 새로운 것을 만들어보세요. 작은
              행동 하나가 아이만의 모험 세계를 성장시킵니다.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                아이 맞춤 활동
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />약 10분부터
                시작
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                완료 보상 제공
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => {
                const isSelected = selectedCategory === category

                return (
                  <Button
                    key={category}
                    type="button"
                    variant={isSelected ? "default" : "outline"}
                    className="shrink-0 rounded-full"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="퀘스트 검색"
                className="pl-9"
                aria-label="퀘스트 검색"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-primary">
              QUEST COLLECTION
            </p>

            <h2 className="mt-2 text-3xl font-bold">시작할 수 있는 퀘스트</h2>
          </div>

          <p className="hidden text-sm text-muted-foreground sm:block">
            총 {filteredQuests.length}개의 퀘스트
          </p>
        </div>

        {filteredQuests.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredQuests.map((quest) => {
              const Icon = quest.icon

              return (
                <Card
                  key={quest.id}
                  className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
                >
                  {quest.featured && (
                    <div className="absolute top-4 right-4">
                      <Badge className="gap-1 rounded-full">
                        <Star className="h-3 w-3 fill-current" />
                        추천
                      </Badge>
                    </div>
                  )}

                  <CardContent className="flex h-full flex-col justify-between p-6 pb-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${quest.iconStyle}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="mt-5">
                      <Badge variant="secondary">{quest.category}</Badge>

                      <h3 className="mt-3 text-xl leading-snug font-bold">
                        {quest.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {quest.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1.5">
                        <Clock3 className="h-3.5 w-3.5" />약 {quest.duration}분
                      </span>

                      <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {quest.location}
                      </span>

                      <span className="rounded-full bg-muted px-2.5 py-1.5">
                        난이도 {quest.difficulty}
                      </span>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t pt-5">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-amber-600">
                        <Star className="h-4 w-4 fill-current" />
                        경험치 {quest.reward}
                      </span>

                      <Link
                        to="/quests/$questId"
                        params={{ questId: quest.id }}
                        className={cn(
                          buttonVariants({
                            variant: "ghost",
                            className: "group/button",
                          })
                        )}
                      >
                        살펴보기
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="mt-10 flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed bg-muted/20 px-6 text-center">
            <Compass className="h-10 w-10 text-muted-foreground" />

            <h3 className="mt-5 text-lg font-bold">
              조건에 맞는 퀘스트가 없어요
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              다른 카테고리를 선택하거나 검색어를 변경해보세요.
            </p>

            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => {
                setSelectedCategory("전체")
                setSearchQuery("")
              }}
            >
              전체 퀘스트 보기
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
