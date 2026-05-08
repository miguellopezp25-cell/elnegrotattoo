import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"

export const metadata = {
  title: "Agendar Cita | CHAPALAINK",
  description: "Agenda tu cita para tatuaje o piercing en CHAPALAINK, Chapala Jalisco.",
}

export default function CitaPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <BookingForm />
      </main>
      <Footer />
    </>
  )
}
