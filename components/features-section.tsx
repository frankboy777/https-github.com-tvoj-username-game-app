import { MessageSquare, Mail, FileText, LayoutTemplate, Phone, CreditCard } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    description: "Powered by GPT-4, our AI assistant handles customer inquiries, generates content, and automates responses 24/7.",
  },
  {
    icon: Mail,
    title: "Email Automation",
    description: "Send personalized emails at scale. Automated follow-ups, newsletters, and transactional emails made simple.",
  },
  {
    icon: FileText,
    title: "Invoice Generation",
    description: "Create professional PDF invoices instantly. Automatic calculations, custom branding, and one-click sending.",
  },
  {
    icon: LayoutTemplate,
    title: "Business Templates",
    description: "Pre-built templates for marketing, SaaS, and e-commerce. Get started in minutes, not days.",
  },
  {
    icon: Phone,
    title: "AI Voice Calls",
    description: "Automated outbound calls powered by AI. Perfect for reminders, confirmations, and lead qualification.",
  },
  {
    icon: CreditCard,
    title: "Stripe Integration",
    description: "Accept payments with one-click checkout. Subscriptions, one-time payments, and invoicing built-in.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need to automate
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features that help you save time, reduce costs, and scale your business without adding headcount.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/50 hover:bg-card/80"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/20">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
