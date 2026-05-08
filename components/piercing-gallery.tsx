"use client"

import { useState } from "react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"

const piercingGallery = [
  {
    id: 1,
    title: "Helix Doble",
    category: "Oreja",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Septum Elegante",
    category: "Nariz",
    image: "https://images.unsplash.com/photo-1608889825103-eb5ed706b6fa?w=600&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Industrial Moderno",
    category: "Oreja",
    image: "https://images.unsplash.com/photo-1600721391689-2564bb8055de?w=600&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Tragus Minimalista",
    category: "Oreja",
    image: "https://images.unsplash.com/photo-1535556116002-6281ff3e9f36?w=600&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Labret Vertical",
    category: "Labio",
    image: "https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Nostril Delicado",
    category: "Nariz",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&h=600&fit=crop",
  },
]

const piercingVideos = [
  {
    id: 1,
    title: "Proceso de Piercing Seguro",
    thumbnail: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Cuidados Post-Piercing",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Joyería Premium",
    thumbnail: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
]

const piercingTypes = [
  { name: "Oreja", items: ["Lóbulo", "Helix", "Tragus", "Industrial", "Daith", "Conch", "Rook"] },
  { name: "Nariz", items: ["Nostril", "Septum", "Bridge"] },
  { name: "Labio", items: ["Labret", "Monroe", "Medusa", "Snake Bites"] },
  { name: "Otros", items: ["Ceja", "Ombligo", "Lengua"] },
]

export function PiercingGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const currentImageIndex = selectedImage !== null ? piercingGallery.findIndex(img => img.id === selectedImage) : -1

  const nextImage = () => {
    if (currentImageIndex < piercingGallery.length - 1) {
      setSelectedImage(piercingGallery[currentImageIndex + 1].id)
    }
  }

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setSelectedImage(piercingGallery[currentImageIndex - 1].id)
    }
  }

  return (
    <section id="piercings" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Body Art</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            GALERÍA DE <span className="text-primary">PIERCINGS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Piercings realizados con joyería de alta calidad y técnicas seguras. Tu expresión, nuestra pasión.
          </p>
        </div>

        {/* Piercing Types */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {piercingTypes.map((type) => (
            <div key={type.name} className="bg-card rounded-lg p-6 border border-border">
              <h3 className="text-lg font-bold text-primary mb-3">{type.name}</h3>
              <ul className="space-y-1">
                {type.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">{item}</li>
                ))}
              </ul>
            </div>
          ))}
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
              {piercingGallery.map((item) => (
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
              {piercingVideos.map((video) => (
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
            {selectedImage !== null ? piercingGallery.find(img => img.id === selectedImage)?.title : "Imagen"}
          </DialogTitle>
          {selectedImage !== null && (
            <div className="relative aspect-square">
              <Image
                src={piercingGallery.find(img => img.id === selectedImage)?.image || ""}
                alt={piercingGallery.find(img => img.id === selectedImage)?.title || ""}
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
                disabled={currentImageIndex === piercingGallery.length - 1}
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
