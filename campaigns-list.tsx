"use client"

import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, TrendingUp, TrendingDown, Pause, Play } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const campaigns = [
  {
    id: 1,
    name: "Black Friday - Eletrônicos",
    platform: "Facebook",
    status: "active",
    budget: 5000,
    spent: 3450,
    roas: 4.8,
    trend: "up",
    conversions: 245,
  },
  {
    id: 2,
    name: "Remarketing - Carrinho Abandonado",
    platform: "Google",
    status: "active",
    budget: 2000,
    spent: 1680,
    roas: 6.2,
    trend: "up",
    conversions: 189,
  },
  {
    id: 3,
    name: "Lançamento Verão 2024",
    platform: "Instagram",
    status: "active",
    budget: 3500,
    spent: 2100,
    roas: 3.4,
    trend: "down",
    conversions: 156,
  },
  {
    id: 4,
    name: "Prospecção - Lookalike",
    platform: "TikTok",
    status: "paused",
    budget: 1500,
    spent: 890,
    roas: 2.1,
    trend: "down",
    conversions: 42,
  },
  {
    id: 5,
    name: "Natal - Presentes",
    platform: "Facebook",
    status: "active",
    budget: 4000,
    spent: 2800,
    roas: 5.1,
    trend: "up",
    conversions: 312,
  },
]

const platformColors: Record<string, string> = {
  Facebook: "bg-blue-500/20 text-blue-400",
  Instagram: "bg-pink-500/20 text-pink-400",
  Google: "bg-yellow-500/20 text-yellow-400",
  TikTok: "bg-cyan-500/20 text-cyan-400",
}

interface CampaignsListProps {
  showAll?: boolean
}

export function CampaignsList({ showAll = false }: CampaignsListProps) {
  const displayCampaigns = showAll ? campaigns : campaigns.slice(0, 4)

  return (
    <div className="space-y-4">
      {displayCampaigns.map((campaign) => (
        <div
          key={campaign.id}
          className="flex items-center gap-4 rounded-lg border border-border/50 bg-secondary/30 p-4"
        >
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">{campaign.name}</span>
              <Badge
                variant="secondary"
                className={platformColors[campaign.platform]}
              >
                {campaign.platform}
              </Badge>
              {campaign.status === "paused" && (
                <Badge variant="outline" className="text-muted-foreground">
                  Pausada
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>
                R$ {campaign.spent.toLocaleString()} / R$ {campaign.budget.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                {campaign.trend === "up" ? (
                  <TrendingUp className="size-3 text-primary" />
                ) : (
                  <TrendingDown className="size-3 text-destructive" />
                )}
                ROAS {campaign.roas}x
              </span>
              <span>{campaign.conversions} conversões</span>
            </div>
            <Progress value={(campaign.spent / campaign.budget) * 100} className="h-1.5" />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                {campaign.status === "active" ? (
                  <>
                    <Pause className="mr-2 size-4" /> Pausar
                  </>
                ) : (
                  <>
                    <Play className="mr-2 size-4" /> Ativar
                  </>
                )}
              </DropdownMenuItem>
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Ver Relatório</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Excluir</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ))}
    </div>
  )
}
