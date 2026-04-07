"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bot, Sparkles, TrendingUp, AlertTriangle, ArrowRight, X } from "lucide-react"
import { useState } from "react"

const insights = [
  {
    type: "opportunity",
    icon: TrendingUp,
    title: "Oportunidade de escala detectada",
    description:
      "Sua campanha 'Black Friday' tem ROAS 4.8x. A IA sugere aumentar o orçamento em 30% para maximizar conversões.",
    action: "Aumentar Orçamento",
  },
  {
    type: "warning",
    icon: AlertTriangle,
    title: "Campanha com performance abaixo",
    description:
      "A campanha 'Lookalike TikTok' está com ROAS 2.1x. Considere pausar ou ajustar segmentação.",
    action: "Ajustar Campanha",
  },
  {
    type: "suggestion",
    icon: Sparkles,
    title: "Novo público sugerido",
    description:
      "Baseado nas conversões recentes, a IA identificou um novo segmento: Mulheres 25-34 anos, interesse em tecnologia.",
    action: "Criar Campanha",
  },
]

export function AIInsights() {
  const [dismissed, setDismissed] = useState<number[]>([])

  const visibleInsights = insights.filter((_, index) => !dismissed.includes(index))

  if (visibleInsights.length === 0) return null

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Bot className="size-4 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Insights da IA</h3>
            <p className="text-xs text-muted-foreground">
              {visibleInsights.length} sugestões baseadas nos seus dados
            </p>
          </div>
          <Badge variant="secondary" className="ml-auto">
            <Sparkles className="mr-1 size-3" />
            Atualizado agora
          </Badge>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {visibleInsights.map((insight, index) => {
            const originalIndex = insights.indexOf(insight)
            return (
              <div
                key={originalIndex}
                className="relative rounded-lg bg-background border border-border p-4 space-y-3"
              >
                <button
                  onClick={() => setDismissed([...dismissed, originalIndex])}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
                <div className="flex items-center gap-2">
                  <div
                    className={`size-6 rounded-full flex items-center justify-center ${
                      insight.type === "opportunity"
                        ? "bg-primary/20 text-primary"
                        : insight.type === "warning"
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-blue-500/20 text-blue-500"
                    }`}
                  >
                    <insight.icon className="size-3.5" />
                  </div>
                  <span className="text-sm font-medium">{insight.title}</span>
                </div>
                <p className="text-xs text-muted-foreground">{insight.description}</p>
                <Button variant="outline" size="sm" className="w-full text-xs">
                  {insight.action}
                  <ArrowRight className="ml-1 size-3" />
                </Button>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
