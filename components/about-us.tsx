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
    name: "Joel Garcia",
    role: "Fundador & Tatuador Principal",
    image: "https://scontent.fgdl3-1.fna.fbcdn.net/v/t39.30808-6/467843900_3868524290102241_1482705475017132255_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=_VyjVt68laAQ7kNvwGCbpYq&_nc_oc=AdoKzy63gqvy3bWg5DtCxTR2TFV8n3eA062HmojdjDmujVkKl6BGes21F-kz36YHdv09IEZaiEpDC1bsDmvikQNG&_nc_zt=23&_nc_ht=scontent.fgdl3-1.fna&_nc_gid=2jiXRlW-32BlWaRIwU8FTw&_nc_ss=7b2a8&oh=00_Af4oIgTPCK9spWNs-gWKhAVYNp_P6eCfaZYenFkC1S_CFg&oe=6A0329A2",
    specialties: ["Realismo", "Black & Grey", "Retratos"],
  },
  {
    name: "Liliana Garcia",
    role: "Artista de Piercings",
    image: "https://scontent.fgdl10-1.fna.fbcdn.net/v/t39.30808-6/493988674_9791055607627605_728182739843566914_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=53a332&_nc_ohc=zp84sovuiX0Q7kNvwESgPVz&_nc_oc=Ado4aVNFbGn_G-oGLbyNZKez-lb8XVIHNqZ3nepXK6BiWF_yVmJNuuITEQKzWjegPUDTHaiF0_celUanlN-Z7uC4&_nc_zt=23&_nc_ht=scontent.fgdl10-1.fna&_nc_gid=vnnlV9aoZwDt_PWUJc0a4g&_nc_ss=7b2a8&oh=00_Af7t875WCcWpGhWm036T-8tN7rMwsAWQpp9uApdqHEju1w&oe=6A032B4A",
    specialties: ["Piercings Faciales", "Dermal", "Joyería"],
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
