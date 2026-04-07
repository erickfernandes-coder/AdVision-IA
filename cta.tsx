"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, CheckCircle2, Zap } from "lucide-react"

const benefits = [
  "Diagnóstico gratuito do seu e-commerce",
  "Projeção de resultados personalizada",
  "Sem compromisso - conheça nossa tecnologia",
]

export function CTA() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card">
          {/* Background Effect */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-1/4 translate-y-1/4 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="relative px-6 py-16 md:px-12 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
                <Zap className="h-4 w-4" />
                Comece sua transformação hoje
              </div>

              <h2 className="text-pretty text-3xl font-bold tracking-tight text-card-foreground md:text-4xl lg:text-5xl">
                Pronto para escalar suas vendas com IA?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Agende uma demonstração gratuita e descubra quanto sua empresa pode 
                crescer com tráfego pago inteligente.
              </p>

              <ul className="mt-8 flex flex-col items-center gap-3 md:flex-row md:justify-center md:gap-6">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {benefit}
                  </li>
                ))}
              </ul>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-primary/30 bg-primary/10 p-6">
                  <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-primary" />
                  <h3 className="text-xl font-semibold text-card-foreground">
                    Recebemos seu contato!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Nossa equipe entrará em contato em até 24 horas.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Input
                    type="email"
                    placeholder="Seu melhor e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 w-full border-border bg-secondary px-4 text-foreground placeholder:text-muted-foreground sm:w-80"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="group h-12 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Agendar Demo Grátis
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
