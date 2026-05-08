"use client"

import { useState } from "react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react"

const tattooGallery = [
  {
    id: 1,
    title: "Realismo en Blanco y Negro",
    category: "Realismo",
    image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=600&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Tribal Moderno",
    category: "Tribal",
    image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Acuarela Vibrante",
    category: "Acuarela",
    image: "https://images.unsplash.com/photo-1475403614135-5f1aa0eb5015?w=600&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Minimalista Fino",
    category: "Minimalista",
    image: "https://images.unsplash.com/photo-1590246814883-57764a9f1cdc?w=600&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Old School Clásico",
    category: "Old School",
    image: "https://images.unsplash.com/photo-1542327897-d73f4005b533?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Geométrico Preciso",
    category: "Geométrico",
    image: "https://images.unsplash.com/photo-1604869515882-4d10fa4b0492?w=600&h=600&fit=crop",
  },
]

const videos = [
  {
    id: 1,
    title: "Proceso de Tatuaje Realista",
    thumbnail: "https://images.unsplash.com/photo-1612459284270-27d0c5351c4a?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Diseño Personalizado",
    thumbnail: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Behind the Scenes",
    thumbnail: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
]

export function TattooGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const currentImageIndex = selectedImage !== null ? tattooGallery.findIndex(img => img.id === selectedImage) : -1

  const nextImage = () => {
    if (currentImageIndex < tattooGallery.length - 1) {
      setSelectedImage(tattooGallery[currentImageIndex + 1].id)
    }
  }

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setSelectedImage(tattooGallery[currentImageIndex - 1].id)
    }
  }

  return (
    <section id="tatuajes" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Nuestro Trabajo</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            GALERÍA DE <span className="text-primary">TATUAJES</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cada pieza es única, diseñada especialmente para ti. Explora nuestra colección de trabajos realizados.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="galeria" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12 bg-secondary">
            <TabsTrigger value="galeria" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Galería
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Videos
            </TabsTrigger>
          </TabsList>

          {/* Gallery Tab */}
          <TabsContent value="galeria">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tattooGallery.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedImage(item.id)}
                  className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer bg-secondary"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-xs text-primary font-medium uppercase tracking-wider">{item.category}</span>
                      <h3 className="text-lg font-bold text-foreground mt-1">{item.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => {
                    setSelectedVideo(video.videoUrl)
                    setVideoModalOpen(true)
                  }}
                  className="group relative aspect-video overflow-hidden rounded-lg cursor-pointer bg-secondary"
                >
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-background/50 flex items-center justify-center group-hover:bg-background/30 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-primary-foreground ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg font-bold text-foreground">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Image Lightbox */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl bg-background border-border p-0">
          <DialogTitle className="sr-only">
            {selectedImage !== null ? tattooGallery.find(img => img.id === selectedImage)?.title : "Imagen"}
          </DialogTitle>
          {selectedImage !== null && (
            <div className="relative aspect-square">
              <Image
                src={tattooGallery.find(img => img.id === selectedImage)?.image || ""}
                alt={tattooGallery.find(img => img.id === selectedImage)?.title || ""}
                fill
                className="object-contain"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={prevImage}
                disabled={currentImageIndex === 0}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/80"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextImage}
                disabled={currentImageIndex === tattooGallery.length - 1}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/80"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Video Modal */}
      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent className="max-w-4xl bg-background border-border p-0">
          <DialogTitle className="sr-only">Video</DialogTitle>
          {selectedVideo && (
            <div className="aspect-video">
              <iframe
                src={selectedVideo}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
