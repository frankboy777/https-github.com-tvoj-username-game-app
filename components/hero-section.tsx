"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Check } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">AI-Powered Invoice Generation</span>
          </div>
          
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Create professional invoices in{" "}
            <span className="text-accent">seconds</span>
          </h1>
          
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            Let AI handle your invoicing. Smart pricing suggestions, automatic tax calculations, 
            multi-language support, and beautiful templates. Download PDFs instantly.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button size="lg" className="h-12 rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90" asChild>
              <Link href="/invoice/new">
                Create Free Invoice
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 rounded-full px-8" asChild>
              <Link href="#features">See How It Works</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>5 free invoices/month</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>PDF download</span>
            </div>
          </div>
        </div>

        {/* Invoice Preview Demo */}
        <div className="mt-16">
          <div className="relative mx-auto max-w-4xl">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-accent/20" />
                  <div>
                    <div className="text-sm font-medium text-foreground">Acme Corporation</div>
                    <div className="text-xs text-muted-foreground">Invoice #INV-2024-001</div>
                  </div>
                </div>
                <div className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                  AI Generated
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">Bill To</div>
                  <div className="text-sm font-medium text-foreground">Tech Solutions Ltd</div>
                  <div className="text-xs text-muted-foreground">123 Business Ave, Suite 100</div>
                </div>
                <div className="space-y-1 text-right">
                  <div className="text-xs text-muted-foreground">Amount Due</div>
                  <div className="text-2xl font-bold text-foreground">$4,250.00</div>
                  <div className="text-xs text-muted-foreground">Due: March 15, 2024</div>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-border">
                <div className="grid grid-cols-12 gap-4 border-b border-border bg-secondary/30 px-4 py-2 text-xs font-medium text-muted-foreground">
                  <div className="col-span-6">Description</div>
                  <div className="col-span-2 text-right">Qty</div>
                  <div className="col-span-2 text-right">Rate</div>
                  <div className="col-span-2 text-right">Amount</div>
                </div>
                <div className="divide-y divide-border">
                  <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm">
                    <div className="col-span-6 text-foreground">Website Development</div>
                    <div className="col-span-2 text-right text-muted-foreground">1</div>
                    <div className="col-span-2 text-right text-muted-foreground">$3,500.00</div>
                    <div className="col-span-2 text-right font-medium text-foreground">$3,500.00</div>
                  </div>
                  <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm">
                    <div className="col-span-6 text-foreground">UI/UX Design Consultation</div>
                    <div className="col-span-2 text-right text-muted-foreground">5</div>
                    <div className="col-span-2 text-right text-muted-foreground">$150.00</div>
                    <div className="col-span-2 text-right font-medium text-foreground">$750.00</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">$4,250.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (0%)</span>
                    <span className="text-foreground">$0.00</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-sm font-medium">
                    <span className="text-foreground">Total</span>
                    <span className="text-accent">$4,250.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
