import { ArrowRight, BarChart3, Bot, Rocket, Target } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Target,
    title: "Diagnóstico Inicial",
    description:
      "Analisamos seu negócio, concorrência e mercado para criar uma estratégia personalizada de tráfego pago.",
  },
  {
    number: "02",
    icon: Bot,
    title: "Configuração da IA",
    description:
      "Configuramos nossa inteligência artificial para entender seu público, produtos e objetivos de conversão.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Otimização Contínua",
    description:
      "A IA monitora e otimiza campanhas 24/7, ajustando lances, segmentações e criativos em tempo real.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Escala e Crescimento",
    description:
      "Com resultados validados, escalamos seu investimento mantendo eficiência e maximizando lucros.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium text-primary">Como Funciona</span>
          <h2 className="mt-4 text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Do diagnóstico à escala em 4 passos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nosso processo é simples, transparente e focado em resultados 
            mensuráveis desde o primeiro dia.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-card text-xs font-bold text-primary ring-2 ring-primary">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="absolute top-8 left-full hidden w-full items-center justify-center lg:flex">
                  <ArrowRight className="h-5 w-5 text-muted-foreground/50" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
