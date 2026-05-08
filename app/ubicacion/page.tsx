import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Location } from "@/components/location"

export const metadata = {
  title: "Ubicación | CHAPALAINK",
  description: "Encuentra CHAPALAINK en Chapala, Jalisco. Mapa, horarios y datos de contacto.",
}

export default function UbicacionPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Location />
      </main>
      <Footer />
    </>
  )
}
