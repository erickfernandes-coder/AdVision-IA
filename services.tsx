import { 
  BarChart3, 
  Bot, 
  Lightbulb, 
  Rocket, 
  ShoppingCart, 
  Target 
} from "lucide-react"

const services = [
  {
    icon: Bot,
    title: "IA para Otimização de Campanhas",
    description:
      "Algoritmos avançados que analisam milhões de dados em tempo real para otimizar lances, segmentação e criativos automaticamente.",
  },
  {
    icon: Target,
    title: "Tráfego Pago Multicanal",
    description:
      "Gestão integrada de Google Ads, Meta Ads, TikTok Ads e outras plataformas com estratégia unificada e resultados escaláveis.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Performance",
    description:
      "Estratégias específicas para lojas virtuais: remarketing dinâmico, catálogo de produtos e campanhas de conversão otimizadas.",
  },
  {
    icon: BarChart3,
    title: "Analytics e Dashboards",
    description:
      "Relatórios em tempo real com métricas que importam: ROAS, CAC, LTV e análise de cohort para decisões baseadas em dados.",
  },
  {
    icon: Lightbulb,
    title: "Criativos Inteligentes",
    description:
      "IA que gera e testa variações de anúncios automaticamente, identificando os melhores performers para cada público.",
  },
  {
    icon: Rocket,
    title: "Escala Automatizada",
    description:
      "Sistema de escala progressiva que aumenta investimento em campanhas vencedoras mantendo eficiência e lucratividade.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium text-primary">Nossos Serviços</span>
          <h2 className="mt-4 text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Tudo que você precisa para escalar suas vendas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Combinamos tecnologia de ponta com estratégias comprovadas para 
            entregar resultados consistentes para seu e-commerce.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
