"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight } from "lucide-react"

const chatDemo = [
  { role: "user", content: "Create a landing page for my startup" },
  { role: "assistant", content: "I'll create a modern landing page with a hero section, features grid, and pricing table. Let me generate that for you..." },
]

export function HeroSection() {
  const [displayedMessages, setDisplayedMessages] = useState<typeof chatDemo>([])
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    const showMessages = async () => {
      await new Promise((r) => setTimeout(r, 800))
      setDisplayedMessages([chatDemo[0]])
      await new Promise((r) => setTimeout(r, 600))
      setIsTyping(true)
      await new Promise((r) => setTimeout(r, 1200))
      setIsTyping(false)
      setDisplayedMessages(chatDemo)
    }
    showMessages()
  }, [])

  return (
    <section className="relative px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <Link
          href="#features"
          className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/30 px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border hover:text-foreground"
        >
          <span>Introducing AI Nexus</span>
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1 className="mb-6 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          The fastest way to build
          <br />
          <span className="text-muted-foreground">AI-powered products</span>
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
          Build transformative AI experiences powered by industry-leading models and tools. Ship faster with intelligent automation.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" className="rounded-full px-6" asChild>
            <Link href="#pricing" className="gap-2">
              Start building
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="lg" className="gap-1 text-muted-foreground" asChild>
            <Link href="/chat">
              View API pricing
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-card/50 p-5 text-left">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-muted" />
                <span className="text-sm text-muted-foreground">User prompt</span>
              </div>
              <div className="space-y-3">
                {displayedMessages.filter(m => m.role === "user").map((msg, i) => (
                  <p key={i} className="text-sm text-foreground">{msg.content}</p>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-secondary/20 p-5 text-left">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground">
                  <span className="text-xs font-bold text-background">AI</span>
                </div>
                <span className="text-sm text-muted-foreground">AI Response</span>
              </div>
              <div className="space-y-3">
                {isTyping ? (
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: "300ms" }} />
                  </div>
                ) : (
                  displayedMessages.filter(m => m.role === "assistant").map((msg, i) => (
                    <p key={i} className="text-sm text-foreground">{msg.content}</p>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
