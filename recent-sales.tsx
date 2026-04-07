"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const sales = [
  {
    id: 1,
    customer: "Maria Silva",
    email: "maria@email.com",
    product: "iPhone 15 Pro",
    amount: 8499,
    time: "2 min atrás",
    campaign: "Black Friday",
  },
  {
    id: 2,
    customer: "João Santos",
    email: "joao@email.com",
    product: "MacBook Air M3",
    amount: 12999,
    time: "15 min atrás",
    campaign: "Remarketing",
  },
  {
    id: 3,
    customer: "Ana Oliveira",
    email: "ana@email.com",
    product: "AirPods Pro",
    amount: 2299,
    time: "32 min atrás",
    campaign: "Lookalike",
  },
  {
    id: 4,
    customer: "Pedro Costa",
    email: "pedro@email.com",
    product: "iPad Pro 12.9",
    amount: 10499,
    time: "1h atrás",
    campaign: "Black Friday",
  },
  {
    id: 5,
    customer: "Carla Mendes",
    email: "carla@email.com",
    product: "Apple Watch Ultra",
    amount: 5999,
    time: "2h atrás",
    campaign: "Natal",
  },
]

export function RecentSales() {
  return (
    <div className="space-y-4">
      {sales.map((sale) => (
        <div key={sale.id} className="flex items-center gap-4">
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary/20 text-primary text-xs">
              {sale.customer
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium leading-none">{sale.customer}</p>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {sale.campaign}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{sale.product}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-primary">
              +R$ {sale.amount.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">{sale.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
