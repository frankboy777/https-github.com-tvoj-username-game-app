import { MessageSquare, Zap, Shield, BarChart3, Code, Globe } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "AI Chat",
    description: "Natural conversations powered by GPT-4. Context-aware responses that understand your business.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed. Get responses in milliseconds, not seconds. Built on edge infrastructure.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant with end-to-end encryption. Your data stays private and secure.",
  },
  {
    icon: Code,
    title: "Developer First",
    description: "Clean APIs, comprehensive SDKs, and detailed documentation. Ship in hours, not weeks.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Real-time insights into usage, costs, and performance. Make data-driven decisions.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy worldwide with automatic scaling. Handle millions of requests without breaking a sweat.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border/40 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Built for developers
          </h2>
          <p className="text-muted-foreground">
            Everything you need to build production-ready AI applications.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-card p-6 transition-colors hover:bg-secondary/30"
            >
              <feature.icon className="mb-4 h-5 w-5 text-muted-foreground" />
              <h3 className="mb-2 font-medium text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-4">
          {[
            { stat: "99.9%", label: "Uptime SLA" },
            { stat: "50ms", label: "Avg response" },
            { stat: "10M+", label: "API calls/day" },
            { stat: "5,000+", label: "Customers" },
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
