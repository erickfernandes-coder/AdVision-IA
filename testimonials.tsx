import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Ricardo Silva",
    role: "CEO",
    company: "TechStore",
    content:
      "Em 3 meses triplicamos nossas vendas. A IA realmente faz diferença na otimização das campanhas. O suporte é excepcional.",
    rating: 5,
  },
  {
    name: "Ana Oliveira",
    role: "Fundadora",
    company: "ModaPlus",
    content:
      "Estava gastando muito em ads sem retorno. Agora tenho ROAS de 12x e consigo escalar com previsibilidade. Recomendo demais!",
    rating: 5,
  },
  {
    name: "Carlos Santos",
    role: "Diretor de Marketing",
    company: "FitLife",
    content:
      "A transparência nos relatórios e a eficiência da IA nos convenceram. Melhor decisão que tomamos para nosso e-commerce.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-secondary/30 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium text-primary">Depoimentos</span>
          <h2 className="mt-4 text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            O que nossos clientes dizem
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Resultados reais de empresários que transformaram seus negócios com nossa tecnologia.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
