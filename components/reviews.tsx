"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const reviews = [
  {
    id: 1,
    name: "Ana Martínez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    date: "Hace 2 semanas",
    service: "Tatuaje Realismo",
    text: "Increíble experiencia. Carlos entendió exactamente lo que quería y el resultado superó todas mis expectativas. El estudio está impecable y me sentí muy cómoda durante todo el proceso. ¡100% recomendado!",
  },
  {
    id: 2,
    name: "Roberto Hernández",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    date: "Hace 1 mes",
    service: "Piercing Industrial",
    text: "María es una profesional excepcional. Me explicó todo el proceso y los cuidados posteriores. El piercing sanó perfectamente. El lugar está muy limpio y el ambiente es genial.",
  },
  {
    id: 3,
    name: "Laura Sánchez",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 5,
    date: "Hace 1 mes",
    service: "Tatuaje Minimalista",
    text: "Mi primer tatuaje y no pude haber elegido mejor lugar. El equipo es súper amable y profesional. Me tomaron el tiempo de explicarme todo y el resultado es hermoso.",
  },
  {
    id: 4,
    name: "Miguel Torres",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    date: "Hace 2 meses",
    service: "Tatuaje Cover Up",
    text: "Tenía un tatuaje viejo que quería cubrir y Diego hizo magia. El diseño nuevo es espectacular y cubrió completamente el anterior. Gran trabajo y excelente precio.",
  },
  {
    id: 5,
    name: "Carmen López",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    rating: 5,
    date: "Hace 3 meses",
    service: "Piercing Septum",
    text: "Llevé a mi hija para su primer piercing y la trataron con mucho cuidado y paciencia. Le explicaron todo el proceso y se sintió muy segura. Volveremos pronto.",
  },
]

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const visibleReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length],
  ]

  return (
    <section id="resenas" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Testimonios</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            LO QUE DICEN <span className="text-primary">NUESTROS CLIENTES</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            La satisfacción de nuestros clientes es nuestro mayor orgullo. Lee sus experiencias.
          </p>
        </div>

        {/* Rating Summary */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 p-6 bg-card rounded-lg border border-border max-w-md mx-auto">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary text-primary" />
            ))}
          </div>
          <div className="text-center sm:text-left">
            <p className="text-2xl font-bold">5.0</p>
            <p className="text-sm text-muted-foreground">Basado en {reviews.length * 10}+ reseñas</p>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {visibleReviews.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-colors"
              >
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground mb-6 line-clamp-4">{review.text}</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold">{review.name}</p>
                    <p className="text-xs text-primary">{review.service}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevReview}
              className="border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={nextReview}
              className="border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Google Review CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">¿Ya nos visitaste? ¡Déjanos tu reseña!</p>
          <Button variant="outline" className="border-border hover:bg-primary hover:text-primary-foreground hover:border-primary">
            Dejar Reseña en Google
          </Button>
        </div>
      </div>
    </section>
  )
}
