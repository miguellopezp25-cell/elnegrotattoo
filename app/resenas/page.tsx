import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reviews } from "@/components/reviews"

export const metadata = {
  title: "Reseñas | CHAPALAINK",
  description: "Lee las opiniones de nuestros clientes satisfechos en CHAPALAINK, Chapala Jalisco.",
}

export default function ResenasPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Reviews />
      </main>
      <Footer />
    </>
  )
}
