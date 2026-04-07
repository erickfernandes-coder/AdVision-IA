"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bot,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Lightbulb,
  Copy,
  Check,
  RefreshCw,
  Megaphone,
  Package,
  Wand2,
  Zap,
  MessageSquare,
  FileText,
  BarChart3,
} from "lucide-react"

const quickActions = [
  {
    id: "campaign",
    title: "Criar Campanha",
    description: "Gere uma campanha completa com IA",
    icon: Megaphone,
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    id: "copy",
    title: "Gerar Copies",
    description: "Crie textos persuasivos para anúncios",
    icon: FileText,
    color: "bg-pink-500/20 text-pink-400",
  },
  {
    id: "audience",
    title: "Sugerir Público",
    description: "Encontre o público-alvo ideal",
    icon: Users,
    color: "bg-green-500/20 text-green-400",
  },
  {
    id: "optimize",
    title: "Otimizar Campanha",
    description: "Melhore o desempenho das campanhas",
    icon: TrendingUp,
    color: "bg-yellow-500/20 text-yellow-400",
  },
  {
    id: "product",
    title: "Analisar Produto",
    description: "Obtenha insights sobre um produto",
    icon: Package,
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    id: "report",
    title: "Gerar Relatório",
    description: "Crie um relatório de performance",
    icon: BarChart3,
    color: "bg-cyan-500/20 text-cyan-400",
  },
]

const examplePrompts = [
  "Crie uma campanha para o iPhone 15 Pro focada em conversões para público de 25-45 anos",
  "Sugira 5 variações de copy para um anúncio de Black Friday",
  "Analise minha campanha de remarketing e sugira melhorias",
  "Qual o melhor público para vender MacBooks no Brasil?",
  "Gere um relatório de performance das últimas 2 semanas",
]

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: `Olá! Sou o assistente de IA do AdVision. Posso ajudar você a:

• **Criar campanhas** otimizadas automaticamente
• **Gerar copies** persuasivos para seus anúncios
• **Sugerir públicos** ideais baseados em dados
• **Analisar performance** e sugerir melhorias
• **Otimizar orçamento** para maximizar ROAS

Como posso ajudar você hoje?`,
    timestamp: new Date(),
  },
]

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleQuickAction = (actionId: string) => {
    const prompts: Record<string, string> = {
      campaign: "Quero criar uma nova campanha de conversão. Me ajude a definir público, orçamento e copies.",
      copy: "Preciso de 5 variações de copy para um anúncio no Facebook. O produto é um iPhone 15 Pro.",
      audience: "Sugira o público-alvo ideal para vender eletrônicos premium no Brasil.",
      optimize: "Analise minhas campanhas ativas e sugira otimizações para melhorar o ROAS.",
      product: "Analise o produto 'MacBook Air M3' e sugira estratégias de venda.",
      report: "Gere um relatório de performance das minhas campanhas dos últimos 30 dias.",
    }
    setInput(prompts[actionId] || "")
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-6 lg:flex-row">
      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        <Card className="flex flex-1 flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Bot className="size-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Assistente AdVision IA</CardTitle>
                <CardDescription>
                  Seu copiloto inteligente para tráfego pago
                </CardDescription>
              </div>
              <Badge className="ml-auto" variant="secondary">
                <Sparkles className="mr-1 size-3" />
                GPT-4 Powered
              </Badge>
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <Avatar className="size-8 shrink-0">
                    <AvatarFallback
                      className={
                        message.role === "assistant"
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary"
                      }
                    >
                      {message.role === "assistant" ? (
                        <Bot className="size-4" />
                      ) : (
                        "JD"
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`group relative max-w-[80%] rounded-lg p-3 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary"
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-sm">
                      {message.content}
                    </div>
                    {message.role === "assistant" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute -right-10 top-0 size-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleCopy(message.content, message.id)}
                      >
                        {copiedId === message.id ? (
                          <Check className="size-4" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <Avatar className="size-8 shrink-0">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      <Bot className="size-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center gap-1 rounded-lg bg-secondary p-3">
                    <span className="size-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="size-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="size-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="border-t p-4">
            {/* Example Prompts */}
            <div className="mb-3 flex flex-wrap gap-2">
              {examplePrompts.slice(0, 3).map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => setInput(prompt)}
                >
                  <Lightbulb className="mr-1 size-3" />
                  {prompt.slice(0, 40)}...
                </Button>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Textarea
                placeholder="Digite sua mensagem ou selecione uma ação rápida..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                className="min-h-[60px] resize-none"
              />
              <div className="flex flex-col gap-2">
                <Button onClick={handleSend} disabled={!input.trim() || isLoading}>
                  <Send className="size-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <RefreshCw className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Sidebar - Quick Actions */}
      <div className="w-full space-y-4 lg:w-80">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="size-4 text-primary" />
              Ações Rápidas
            </CardTitle>
            <CardDescription>
              Selecione uma ação para começar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                variant="ghost"
                className="w-full justify-start h-auto p-3"
                onClick={() => handleQuickAction(action.id)}
              >
                <div className={`size-8 rounded-lg ${action.color} flex items-center justify-center mr-3`}>
                  <action.icon className="size-4" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="size-4 text-primary" />
              Insights Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-primary/10 border border-primary/20 p-3">
              <p className="text-xs text-primary font-medium mb-1">Oportunidade Detectada</p>
              <p className="text-xs text-muted-foreground">
                Seu público de 25-34 anos tem CTR 40% maior. Considere aumentar o orçamento.
              </p>
            </div>
            <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-3">
              <p className="text-xs text-yellow-500 font-medium mb-1">Atenção Necessária</p>
              <p className="text-xs text-muted-foreground">
                2 campanhas com CPA acima da meta. Clique para analisar.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function generateAIResponse(input: string): string {
  const lowercaseInput = input.toLowerCase()

  if (lowercaseInput.includes("campanha") || lowercaseInput.includes("criar")) {
    return `Excelente! Vou ajudá-lo a criar uma campanha otimizada. Baseado nos seus dados históricos, sugiro:

**Configuração da Campanha:**
• **Objetivo:** Conversões
• **Orçamento:** R$ 3.000/mês (baseado no seu histórico de ROAS)
• **Plataforma:** Facebook + Instagram (melhor performance)

**Público Sugerido:**
• Idade: 25-45 anos
• Gênero: Todos
• Interesses: Tecnologia, E-commerce, Gadgets
• Comportamento: Compradores online frequentes

**Copies Sugeridos:**
1. "Transforme sua rotina com o iPhone 15 Pro. Frete grátis + 12x sem juros!"
2. "O futuro chegou. iPhone 15 Pro com câmera profissional."

Deseja que eu crie essa campanha automaticamente?`
  }

  if (lowercaseInput.includes("copy") || lowercaseInput.includes("texto")) {
    return `Aqui estão 5 variações de copy persuasivo:

**Copy 1 - Urgência:**
"Últimas unidades! iPhone 15 Pro com 15% OFF só hoje. Não perca!"

**Copy 2 - Benefício:**
"Fotos profissionais no seu bolso. iPhone 15 Pro com câmera de 48MP."

**Copy 3 - Social Proof:**
"Mais de 10.000 clientes satisfeitos. Descubra o iPhone 15 Pro."

**Copy 4 - Exclusividade:**
"Seja um dos primeiros a ter. iPhone 15 Pro - Edição Limitada."

**Copy 5 - Valor:**
"iPhone 15 Pro em até 12x sem juros. Parcelas de R$ 708."

Deseja que eu teste essas copies em um A/B test automático?`
  }

  if (lowercaseInput.includes("público") || lowercaseInput.includes("audiência")) {
    return `Com base na análise dos seus dados de conversão, identifiquei os seguintes públicos com alto potencial:

**Público #1 - Alta Conversão (Recomendado)**
• Mulheres, 28-42 anos
• Interesse: Tecnologia, Lifestyle Premium
• Localização: SP, RJ, MG
• ROAS estimado: 5.2x

**Público #2 - Alto Ticket**
• Homens, 30-50 anos
• Interesse: Business, Empreendedorismo
• Renda: Alta
• ROAS estimado: 4.8x

**Público #3 - Lookalike 1%**
• Baseado nos seus melhores compradores
• Tamanho: 1.2M pessoas
• ROAS estimado: 4.5x

Devo criar segmentações automáticas para esses públicos?`
  }

  return `Entendi sua solicitação! Estou analisando seus dados para fornecer a melhor resposta.

Baseado no seu histórico de campanhas e produtos, posso ajudar com:

• Análise detalhada de performance
• Sugestões de otimização
• Criação de novos públicos
• Geração de copies otimizados

O que gostaria de explorar primeiro?`
}
