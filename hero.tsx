"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, TrendingUp, Users, Zap } from "lucide-react"
import { useEffect, useState } from "react"

const stats = [
  { value: "300%", label: "Aumento em vendas" },
  { value: "50%", label: "Redução no CPA" },
  { value: "10x", label: "ROI médio" },
]

export function Hero() {
  const [count, setCount] = useState({ vendas: 0, roas: 0, clientes: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => ({
        vendas: Math.min(prev.vendas + 3, 300),
        roas: Math.min(prev.roas + 0.1, 10),
        clientes: Math.min(prev.clientes + 5, 500),
      }))
    }, 20)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Zap className="h-4 w-4" />
              Potencializado por Inteligência Artificial
            </div>

            <h1 className="text-pretty text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Escale suas vendas com{" "}
              <span className="text-primary">tráfego pago inteligente</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Nossa IA analisa, otimiza e escala suas campanhas de tráfego pago 24/7. 
              Aumente conversões, reduza custos e maximize o ROI do seu e-commerce automaticamente.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Começar Agora
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="group border-border text-foreground hover:bg-secondary"
              >
                <Play className="mr-2 h-4 w-4" />
                Ver Demonstração
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 pt-4">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-primary/5">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-semibold text-card-foreground">Dashboard de Performance</h3>
                <span className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">
                  Ao vivo
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-secondary p-4">
                  <TrendingUp className="mb-2 h-5 w-5 text-primary" />
                  <div className="text-2xl font-bold text-card-foreground">
                    +{count.vendas}%
                  </div>
                  <div className="text-xs text-muted-foreground">Vendas</div>
                </div>
                <div className="rounded-xl bg-secondary p-4">
                  <Zap className="mb-2 h-5 w-5 text-primary" />
                  <div className="text-2xl font-bold text-card-foreground">
                    {count.roas.toFixed(1)}x
                  </div>
                  <div className="text-xs text-muted-foreground">ROAS</div>
                </div>
                <div className="rounded-xl bg-secondary p-4">
                  <Users className="mb-2 h-5 w-5 text-primary" />
                  <div className="text-2xl font-bold text-card-foreground">
                    +{count.clientes}
                  </div>
                  <div className="text-xs text-muted-foreground">Clientes</div>
                </div>
              </div>

              {/* Chart Simulation */}
              <div className="mt-6 h-40 rounded-xl bg-secondary p-4">
                <div className="mb-2 text-xs text-muted-foreground">Taxa de Conversão</div>
                <div className="flex h-28 items-end gap-2">
                  {[40, 55, 45, 70, 65, 85, 90, 75, 95, 88, 92, 98].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t bg-primary/60 transition-all duration-500 hover:bg-primary"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 rounded-xl border border-border bg-card p-3 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                <span className="text-xs text-card-foreground">IA Otimizando...</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card p-3 shadow-lg">
              <div className="text-xs text-muted-foreground">Custo por aquisição</div>
              <div className="flex items-center gap-1">
                <span className="text-lg font-bold text-primary">-47%</span>
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
