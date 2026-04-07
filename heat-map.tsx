"use client"

import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, MapPin } from "lucide-react"

const regions = [
  { name: "São Paulo", conversions: 847, percentage: 32, growth: "+15%" },
  { name: "Rio de Janeiro", conversions: 523, percentage: 20, growth: "+8%" },
  { name: "Minas Gerais", conversions: 412, percentage: 16, growth: "+22%" },
  { name: "Paraná", conversions: 289, percentage: 11, growth: "+12%" },
  { name: "Rio Grande do Sul", conversions: 234, percentage: 9, growth: "+5%" },
  { name: "Bahia", conversions: 178, percentage: 7, growth: "+18%" },
  { name: "Outros", conversions: 131, percentage: 5, growth: "+3%" },
]

interface HeatMapProps {
  expanded?: boolean
}

export function HeatMap({ expanded = false }: HeatMapProps) {
  const displayRegions = expanded ? regions : regions.slice(0, 5)

  return (
    <div className="space-y-4">
      {/* Map Visualization */}
      <div className="relative aspect-[4/3] rounded-lg bg-secondary/50 border border-border/50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
              <MapPin className="size-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">
              Mapa interativo de conversões
            </p>
          </div>
        </div>
        {/* Simulated heat spots */}
        <div className="absolute top-1/4 left-1/3 size-12 rounded-full bg-primary/30 blur-xl" />
        <div className="absolute top-1/3 left-1/2 size-8 rounded-full bg-primary/20 blur-lg" />
        <div className="absolute bottom-1/3 left-1/4 size-6 rounded-full bg-primary/15 blur-md" />
      </div>

      {/* Region Stats */}
      <div className="space-y-3">
        {displayRegions.map((region) => (
          <div key={region.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{region.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">
                  {region.conversions} vendas
                </span>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 text-primary">
                  <TrendingUp className="mr-0.5 size-2.5" />
                  {region.growth}
                </Badge>
              </div>
            </div>
            <Progress value={region.percentage} className="h-1.5" />
          </div>
        ))}
      </div>

      {/* AI Suggestion */}
      <div className="rounded-lg bg-primary/10 border border-primary/20 p-3">
        <p className="text-xs text-primary">
          <strong>Sugestão IA:</strong> Aumente o orçamento em Minas Gerais - crescimento de 22% 
          indica alto potencial de conversão nessa região.
        </p>
      </div>
    </div>
  )
}
