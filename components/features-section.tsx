import { Sparkles, Globe, Calculator, FileDown, Palette, Zap } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Suggestions",
    description: "Get smart recommendations for service descriptions, pricing, and business details based on your industry.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description: "Generate invoices in English, Slovak, or French with localized date formats and currency symbols.",
  },
  {
    icon: Calculator,
    title: "Smart Tax Calculation",
    description: "Automatic VAT/GST calculations based on client country. Supports EU, US, UK, and Canadian tax rates.",
  },
  {
    icon: FileDown,
    title: "Instant PDF Export",
    description: "Download professional PDF invoices instantly. Print-ready and optimized for any device.",
  },
  {
    icon: Palette,
    title: "Beautiful Templates",
    description: "Choose from 4 professional templates: Modern, Classic, Minimal, and Bold. Customize to match your brand.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Create a complete invoice in under 60 seconds. AI fills in the details while you focus on your business.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border/40 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Everything you need to invoice professionally
          </h2>
          <p className="text-muted-foreground">
            Powerful features designed to save you time and impress your clients.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-card p-6 transition-colors hover:bg-secondary/30"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <feature.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mb-2 font-medium text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-4">
          {[
            { stat: "50K+", label: "Invoices Created" },
            { stat: "3 sec", label: "Avg Generation" },
            { stat: "40+", label: "Countries" },
            { stat: "4.9/5", label: "User Rating" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center bg-card py-8 text-center">
              <span className="text-3xl font-semibold text-foreground">{item.stat}</span>
              <span className="mt-1 text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
