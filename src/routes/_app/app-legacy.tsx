import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_app/app-legacy")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <iframe
      src="https://copilotstudio.microsoft.com/environments/Default-a5a060c4-00b2-4343-b6c9-23625439a0c0/bots/cr9fa_afterschooladventureagent_0PrWrX/webchat?__version__=2&enableFileAttachment=false&cliAgent=true"
      className="size-full border-0"
    ></iframe>
  )
}
