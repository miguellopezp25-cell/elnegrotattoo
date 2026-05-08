import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Location() {
  return (
    <section id="ubicacion" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Encuéntranos</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            NUESTRA <span className="text-primary">UBICACIÓN</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Estamos ubicados en el corazón de Chapala, Jalisco. Visítanos y conoce nuestro estudio.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] rounded-lg overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29792.53574947701!2d-103.20582775!3d20.29706775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842f462bad17f8b5%3A0x8d8f1e35eba1b0a5!2sChapala%2C%20Jalisco%2C%20Mexico!5e0!3m2!1sen!2sus!4v1709654321098!5m2!1sen!2sus"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de CHAPALAINK"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Dirección</h3>
                <p className="text-muted-foreground">
                  Calle Morelos #123, Centro
                  <br />
                  Chapala, Jalisco, México
                  <br />
                  C.P. 45900
                </p>
                <Button asChild variant="link" className="text-primary px-0 mt-2">
                  <Link href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                    Ver en Google Maps <ExternalLink className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Teléfono</h3>
                <p className="text-muted-foreground">+52 (376) 123-4567</p>
                <p className="text-muted-foreground">WhatsApp: +52 (376) 765-4321</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Email</h3>
                <p className="text-muted-foreground">contacto@chapalaink.com</p>
                <p className="text-muted-foreground">citas@chapalaink.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Horario</h3>
                <div className="text-muted-foreground space-y-1">
                  <p>Lunes - Viernes: 10:00 AM - 8:00 PM</p>
                  <p>Sábado: 10:00 AM - 6:00 PM</p>
                  <p>Domingo: Cerrado</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="#agendar">Agenda tu Cita Ahora</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
