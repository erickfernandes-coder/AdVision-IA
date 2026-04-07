const logos = [
  "Shopify",
  "WooCommerce",
  "VTEX",
  "Nuvemshop",
  "Magento",
  "Tray",
]

export function Logos() {
  return (
    <section className="border-y border-border bg-secondary/20 py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <p className="mb-8 text-center text-sm text-muted-foreground">
          Integramos com as principais plataformas de e-commerce
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="text-lg font-semibold text-muted-foreground/50 transition-colors hover:text-muted-foreground"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
