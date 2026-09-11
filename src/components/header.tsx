import { useState } from "react"
import { Link, useNavigate } from "@tanstack/react-router"
import { ArrowRight, Compass, LogIn, Menu, Sparkles } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "cn"

const navigationItems = [
  {
    label: "주요 기능",
    sectionId: "features",
  },
  {
    label: "이용 방법",
    sectionId: "how-it-works",
  },
  {
    label: "차별점",
    sectionId: "difference",
  },
]

export function Header() {
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = async (sectionId: string) => {
    let section = document.getElementById(sectionId)

    if (!section) {
      await navigate({
        to: "/",
      })

      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }, 100)

      return
    }

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const handleNavigation = async (sectionId: string) => {
    setIsMobileMenuOpen(false)
    await scrollToSection(sectionId)
  }

  const handleQuestStart = () => {
    setIsMobileMenuOpen(false)
  }

  const handleLogin = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2"
          aria-label="Questart 홈으로 이동"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-5" />
          </div>

          <span className="mt-1 font-display text-xl leading-none font-bold tracking-tight">
            Questart
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="주요 메뉴"
        >
          {navigationItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => scrollToSection(item.sectionId)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            variant="outline"
            className="h-9 px-4"
            onClick={handleLogin}
          >
            로그인
          </Button>

          <Button type="button" className="h-9 px-4" onClick={handleQuestStart}>
            퀘스트 시작
          </Button>
        </div>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger
            className={cn(
              buttonVariants({
                variant: "ghost",
                size: "icon",
                className: "md:hidden",
              })
            )}
            aria-label="모바일 메뉴 열기"
          >
            <Menu className="size-5" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-[min(22rem,calc(100vw-2rem))] flex-col p-0"
          >
            <SheetHeader className="border-b px-6 py-5 text-left">
              <SheetTitle className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Sparkles className="size-5" />
                </div>

                <span className="mt-1 font-display text-xl leading-none font-bold">
                  Questart
                </span>
              </SheetTitle>

              <SheetDescription>
                오늘 시작할 새로운 모험을 만나보세요.
              </SheetDescription>
            </SheetHeader>

            <nav
              className="flex flex-1 flex-col gap-2 px-4 py-6"
              aria-label="모바일 주요 메뉴"
            >
              {navigationItems.map((item, index) => (
                <button
                  key={item.sectionId}
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium transition-colors hover:bg-muted"
                  onClick={() => handleNavigation(item.sectionId)}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                      {index + 1}
                    </span>

                    {item.label}
                  </span>

                  <ArrowRight className="size-4 text-muted-foreground" />
                </button>
              ))}

              <div className="my-3 border-t" />

              <Link
                to="/parents"
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 font-medium transition-colors hover:bg-muted"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="flex items-center gap-3">
                  <Compass className="size-5 text-primary" />
                  보호자용 안내
                </span>

                <ArrowRight className="size-4 text-muted-foreground" />
              </Link>
            </nav>

            <div className="border-t bg-muted/30 p-4">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleLogin}
              >
                <LogIn className="mr-2 size-4" />
                로그인
              </Button>

              <Button
                type="button"
                className="mt-2 w-full"
                onClick={handleQuestStart}
              >
                <Sparkles className="mr-2 size-4" />
                퀘스트 시작하기
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
