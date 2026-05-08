import { Hero } from "@/components/hero"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Palette, Gem, MapPin, Star, Calendar } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Tatuajes",
    description: "Arte personalizado que cuenta tu historia en tu piel",
    href: "/tatuajes",
  },
  {
    icon: Gem,
    title: "Piercings",
    description: "Perforaciones profesionales con joyería de alta calidad",
    href: "/piercings",
  },
  {
    icon: Star,
    title: "Reseñas",
    description: "Lo que nuestros clientes dicen sobre nosotros",
    href: "/resenas",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    description: "Encuéntranos en el corazón de Chapala, Jalisco",
    href: "/ubicacion",
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        
        {/* Quick Links Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Explora <span className="text-primary">Nuestros Servicios</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Descubre todo lo que CHAPALAINK tiene para ofrecerte
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {feature.description}
                  </p>
                  <span className="inline-flex items-center text-primary text-sm font-medium">
                    Ver más
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
            
            {/* CTA */}
            <div className="text-center mt-16">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                <Link href="/cita">
                  <Calendar className="mr-2 h-5 w-5" />
                  Agenda Tu Cita Ahora
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
