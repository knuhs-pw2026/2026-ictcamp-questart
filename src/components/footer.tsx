import { Sparkles } from "lucide-react"

const serviceItems = ["주요 기능", "이용 방법", "Questart의 차별점"]

const guideItems = ["이용약관", "개인정보 처리방침", "문의하기"]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <section aria-labelledby="footer-brand">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </div>

              <span
                id="footer-brand"
                className="mt-1 font-display text-xl font-bold tracking-tight"
              >
                Questart
              </span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              AI가 아이에게 현실 속 퀘스트를 제안하고, 아이의 행동과 기록이
              새로운 세계의 성장으로 이어지는 모험 플랫폼입니다.
            </p>
          </section>

          <section aria-labelledby="footer-service">
            <h2 id="footer-service" className="text-sm font-semibold">
              서비스
            </h2>

            <ul className="mt-4 space-y-3">
              {serviceItems.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-guide">
            <h2 id="footer-guide" className="text-sm font-semibold">
              안내
            </h2>

            <ul className="mt-4 space-y-3">
              {guideItems.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 border-t pt-6">
          <p className="font-display text-sm text-muted-foreground">
            © {currentYear} Questart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
