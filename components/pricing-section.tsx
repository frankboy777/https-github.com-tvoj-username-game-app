"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Hobby",
    price: "$0",
    period: "/month",
    description: "Perfect for side projects and experimentation.",
    features: [
      "1,000 API calls/month",
      "GPT-4o mini access",
      "Community support",
      "Basic analytics",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$20",
    period: "/month",
    description: "For professional developers and small teams.",
    features: [
      "100,000 API calls/month",
      "GPT-4o & Claude access",
      "Priority support",
      "Advanced analytics",
      "Custom fine-tuning",
      "Webhook integrations",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced requirements.",
    features: [
      "Unlimited API calls",
      "All models included",
      "Dedicated support",
      "Custom SLAs",
      "SSO & SAML",
      "On-premise deployment",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="border-t border-border/40 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground">
            Start free, scale as you grow. No hidden fees or surprise charges.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-xl border p-6",
                plan.highlighted
                  ? "border-foreground/20 bg-secondary/30"
                  : "border-border/60 bg-card/50"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-4">
                  <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
                    Popular
                  </span>
                </div>
              )}

              <div className="mb-5">
                <h3 className="text-lg font-medium text-foreground">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="mb-6 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "default" : "outline"}
                className={cn(
                  "w-full rounded-lg",
                  plan.highlighted && "bg-foreground text-background hover:bg-foreground/90"
                )}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
