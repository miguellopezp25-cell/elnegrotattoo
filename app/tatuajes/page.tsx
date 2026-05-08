import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TattooGallery } from "@/components/tattoo-gallery"

export const metadata = {
  title: "Galería de Tatuajes | CHAPALAINK",
  description: "Explora nuestra galería de tatuajes y videos de los mejores trabajos realizados en CHAPALAINK, Chapala Jalisco.",
}

export default function TatuajesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <TattooGallery />
      </main>
      <Footer />
    </>
  )
}
