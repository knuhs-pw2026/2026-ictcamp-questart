import { Fragment } from "react"

import { Outlet, createRootRoute } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <Fragment>
      <Header />
      <Outlet />
      <Footer />

      <TanStackRouterDevtools />
    </Fragment>
  )
}
