"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Send, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export function BookingForm() {
  const [date, setDate] = useState<Date>()
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="agendar" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¡Solicitud Enviada!</h2>
            <p className="text-muted-foreground mb-8">
              Hemos recibido tu solicitud de cita. Te contactaremos pronto para confirmar la fecha y hora.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline" className="border-border">
              Agendar Otra Cita
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="agendar" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Reservaciones</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            AGENDA TU <span className="text-primary">CITA</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Completa el formulario y nos pondremos en contacto contigo para confirmar tu cita.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="bg-card rounded-lg p-6 md:p-8 border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo *</Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre"
                    required
                    className="bg-input border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+52 (000) 000-0000"
                    required
                    className="bg-input border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  required
                  className="bg-input border-border"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Servicio *</Label>
                  <Select required>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Selecciona un servicio" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="tatuaje-pequeno">Tatuaje Pequeño</SelectItem>
                      <SelectItem value="tatuaje-mediano">Tatuaje Mediano</SelectItem>
                      <SelectItem value="tatuaje-grande">Tatuaje Grande</SelectItem>
                      <SelectItem value="coverup">Cover Up</SelectItem>
                      <SelectItem value="piercing-oreja">Piercing Oreja</SelectItem>
                      <SelectItem value="piercing-nariz">Piercing Nariz</SelectItem>
                      <SelectItem value="piercing-otro">Piercing Otro</SelectItem>
                      <SelectItem value="consulta">Consulta Gratuita</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Fecha Preferida</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal bg-input border-border"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-popover border-border" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Describe tu Idea *</Label>
                <Textarea
                  id="description"
                  placeholder="Cuéntanos sobre el diseño que tienes en mente, tamaño aproximado, ubicación en el cuerpo, referencias, etc."
                  rows={4}
                  required
                  className="bg-input border-border resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label>¿Cómo nos encontraste?</Label>
                <Select>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Selecciona una opción" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="facebook">Facebook</SelectItem>
                    <SelectItem value="google">Google</SelectItem>
                    <SelectItem value="recomendacion">Recomendación</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar Solicitud
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Al enviar este formulario, aceptas que nos comuniquemos contigo para coordinar tu cita.
              </p>
            </form>
          </div>

          {/* Calendar Embed Placeholder */}
          <div className="bg-card rounded-lg p-6 md:p-8 border border-border">
            <h3 className="text-xl font-bold mb-4">Calendario de Disponibilidad</h3>
            <p className="text-muted-foreground mb-6 text-sm">
              Consulta nuestra disponibilidad en tiempo real. Los horarios mostrados están sujetos a confirmación.
            </p>
            
            {/* Interactive Calendar */}
            <div className="bg-secondary/50 rounded-lg p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => date < new Date() || date.getDay() === 0}
                className="rounded-md"
              />
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Disponible</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-muted" />
                <span className="text-muted-foreground">No Disponible</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <h4 className="font-bold text-primary mb-2">¿Prefieres WhatsApp?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Escríbenos directamente para agendar tu cita de forma más rápida.
              </p>
              <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href="https://wa.me/523761234567" target="_blank" rel="noopener noreferrer">
                  Escribir por WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
