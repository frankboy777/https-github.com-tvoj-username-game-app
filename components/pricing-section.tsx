"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Basic",
    price: "$0",
    period: "/month",
    description: "For freelancers just getting started.",
    features: [
      "5 invoices per month",
      "2 invoice templates",
      "PDF download",
      "Basic AI suggestions",
      "Email support",
    ],
    cta: "Start Free",
    href: "/invoice/new",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing businesses and agencies.",
    features: [
      "Unlimited invoices",
      "All 4 templates",
      "Advanced AI suggestions",
      "Multi-language support",
      "Smart tax calculation",
      "Custom branding",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    href: "/invoice/new",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$79",
    period: "/month",
    description: "For enterprises and large teams.",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "API access",
      "Custom integrations",
      "Dedicated account manager",
      "White-label options",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    href: "/invoice/new",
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
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-xl border p-6",
                plan.highlighted
                  ? "border-accent/50 bg-accent/5"
                  : "border-border/60 bg-card/50"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-4">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                    Recommended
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
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "w-full rounded-full",
                  plan.highlighted
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
                asChild
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
