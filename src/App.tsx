import { lazy } from "react"
import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "react-router"
import { AppShell } from "@/components/layout/app-shell"
import { Toaster } from "@/components/ui/sonner"

const HomePage = lazy(() => import("@/pages/home-page").then((module) => ({ default: module.HomePage })))
const ConvertPage = lazy(() => import("@/pages/convert-page").then((module) => ({ default: module.ConvertPage })))
const TranslatePage = lazy(() => import("@/pages/translate-page").then((module) => ({ default: module.TranslatePage })))
const PlacesPage = lazy(() => import("@/pages/places-page").then((module) => ({ default: module.PlacesPage })))
const PlacePage = lazy(() => import("@/pages/place-page").then((module) => ({ default: module.PlacePage })))
const GuidePage = lazy(() => import("@/pages/guide-page").then((module) => ({ default: module.GuidePage })))
const NotFoundPage = lazy(() => import("@/pages/not-found-page").then((module) => ({ default: module.NotFoundPage })))

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="sugbo-theme">
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="convert" element={<ConvertPage />} />
          <Route path="translate" element={<TranslatePage />} />
          <Route path="places" element={<PlacesPage />} />
          <Route path="places/:slug" element={<PlacePage />} />
          <Route path="guide" element={<GuidePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster position="top-center" />
    </BrowserRouter>
    </ThemeProvider>
  )
}
