import Image from "next/image"
import { Shield, Heart, Award, Users } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Higiene Impecable",
    description: "Utilizamos materiales desechables y esterilizados. Tu seguridad es nuestra prioridad absoluta.",
  },
  {
    icon: Heart,
    title: "Pasión por el Arte",
    description: "Cada tatuaje y piercing es una obra de arte. Nos apasiona lo que hacemos.",
  },
  {
    icon: Award,
    title: "Experiencia Comprobada",
    description: "Más de 8 años perfeccionando nuestro arte y técnicas profesionales.",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Escuchamos tus ideas y las transformamos en realidad. Tu visión, nuestras manos.",
  },
]

const team = [
  {
    name: "Carlos Ramírez",
    role: "Fundador & Tatuador Principal",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    specialties: ["Realismo", "Black & Grey", "Retratos"],
  },
  {
    name: "María González",
    role: "Artista de Piercings",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    specialties: ["Piercings Faciales", "Dermal", "Joyería"],
  },
  {
    name: "Diego Torres",
    role: "Tatuador",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    specialties: ["Old School", "Neo Traditional", "Color"],
  },
]

export function AboutUs() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Conócenos</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mt-4 mb-6">
            QUIÉNES <span className="text-primary">SOMOS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Somos un equipo apasionado por el arte corporal, comprometidos con la excelencia y la satisfacción de nuestros clientes.
          </p>
        </div>

        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="aspect-[4/3] relative rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=800&h=600&fit=crop"
                alt="CHAPALAINK Studio"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg">
              <p className="text-4xl font-bold">8+</p>
              <p className="text-sm">Años de Experiencia</p>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6">Nuestra Historia</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              CHAPALAINK nació en 2017 con un sueño simple: crear un espacio donde el arte corporal se realizara con los más altos estándares de calidad y profesionalismo en Chapala, Jalisco.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Desde entonces, hemos tatuado a más de 500 clientes satisfechos, siempre manteniendo nuestro compromiso con la higiene, la creatividad y la atención personalizada.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nuestro estudio cuenta con todas las certificaciones de salubridad requeridas y utilizamos únicamente materiales de primera calidad importados de las mejores marcas del mundo.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value) => (
            <div key={value.title} className="bg-background rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
              <value.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Team */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">Nuestro Equipo</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-border group-hover:border-primary transition-colors">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                <p className="text-primary text-sm mb-3">{member.role}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.specialties.map((specialty) => (
                    <span key={specialty} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
