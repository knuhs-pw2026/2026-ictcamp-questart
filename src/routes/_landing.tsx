import { Fragment } from "react"

import { Outlet, createFileRoute } from "@tanstack/react-router"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const Route = createFileRoute("/_landing")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Fragment>
      <Header />
      <Outlet />
      <Footer />
    </Fragment>
  )
}
