import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutUs } from "@/components/about-us"

export const metadata = {
  title: "Quiénes Somos | CHAPALAINK",
  description: "Conoce la historia, equipo y valores de CHAPALAINK, tu estudio de tatuajes y piercings en Chapala, Jalisco.",
}

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <AboutUs />
      </main>
      <Footer />
    </>
  )
}
