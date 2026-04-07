"use client"

import { TrendingUp } from "lucide-react"

const results = [
  {
    company: "TechStore",
    industry: "Eletrônicos",
    metrics: [
      { label: "Aumento em Vendas", value: "+287%" },
      { label: "Redução no CAC", value: "-52%" },
      { label: "ROAS", value: "8.4x" },
    ],
  },
  {
    company: "ModaPlus",
    industry: "Moda Feminina",
    metrics: [
      { label: "Aumento em Vendas", value: "+342%" },
      { label: "Redução no CAC", value: "-61%" },
      { label: "ROAS", value: "12.1x" },
    ],
  },
  {
    company: "FitLife",
    industry: "Suplementos",
    metrics: [
      { label: "Aumento em Vendas", value: "+198%" },
      { label: "Redução no CAC", value: "-45%" },
      { label: "ROAS", value: "6.8x" },
    ],
  },
  {
    company: "PetWorld",
    industry: "Pet Shop",
    metrics: [
      { label: "Aumento em Vendas", value: "+256%" },
      { label: "Redução no CAC", value: "-58%" },
      { label: "ROAS", value: "9.2x" },
    ],
  },
]

const globalStats = [
  { value: "R$ 50M+", label: "Gerenciados em Ads" },
  { value: "200+", label: "Clientes Ativos" },
  { value: "8.5x", label: "ROAS Médio" },
  { value: "98%", label: "Taxa de Retenção" },
]

export function Results() {
  return (
    <section id="resultados" className="bg-secondary/30 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium text-primary">Resultados Comprovados</span>
          <h2 className="mt-4 text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Cases de sucesso que comprovam nossa eficiência
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Veja como ajudamos e-commerces de diversos segmentos a alcançar 
            resultados extraordinários com nossa tecnologia.
          </p>
        </div>

        {/* Global Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {globalStats.map((stat, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <div className="text-3xl font-bold text-primary md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {results.map((result, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">
                    {result.company}
                  </h3>
                  <p className="text-sm text-muted-foreground">{result.industry}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {result.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex}>
                    <div className="text-2xl font-bold text-primary">
                      {metric.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
