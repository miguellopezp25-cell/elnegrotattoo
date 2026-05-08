import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PiercingGallery } from "@/components/piercing-gallery"

export const metadata = {
  title: "Galería de Piercings | CHAPALAINK",
  description: "Descubre nuestra colección de piercings profesionales en CHAPALAINK, Chapala Jalisco.",
}

export default function PiercingsPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <PiercingGallery />
      </main>
      <Footer />
    </>
  )
}
