"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Plus, Search, Send, Clock, CheckCircle, XCircle } from "lucide-react"

const emails = [
  { id: 1, subject: "Welcome to AutomateAI", recipient: "john@acme.com", status: "Sent", sentAt: "2026-03-28 14:30", openRate: "45%" },
  { id: 2, subject: "Invoice #INV-001 Payment Confirmation", recipient: "billing@acme.com", status: "Sent", sentAt: "2026-03-28 10:15", openRate: "100%" },
  { id: 3, subject: "Monthly Newsletter - March 2026", recipient: "newsletter@list.com", status: "Scheduled", sentAt: "2026-03-30 09:00", openRate: "-" },
  { id: 4, subject: "Follow-up: Project Proposal", recipient: "sarah@techstart.io", status: "Sent", sentAt: "2026-03-27 16:45", openRate: "78%" },
  { id: 5, subject: "Meeting Reminder", recipient: "team@designstudio.co", status: "Failed", sentAt: "2026-03-26 08:00", openRate: "-" },
  { id: 6, subject: "Quarterly Report", recipient: "cfo@globalmedia.com", status: "Sent", sentAt: "2026-03-25 11:20", openRate: "100%" },
]

const emailTemplates = [
  { name: "Welcome Email", description: "New customer onboarding" },
  { name: "Invoice Reminder", description: "Payment follow-up" },
  { name: "Monthly Newsletter", description: "Regular updates" },
  { name: "Follow-up Email", description: "Sales outreach" },
]

export default function EmailsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredEmails = emails.filter(
    (email) =>
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.recipient.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sentCount = emails.filter((e) => e.status === "Sent").length
  const scheduledCount = emails.filter((e) => e.status === "Scheduled").length
  const failedCount = emails.filter((e) => e.status === "Failed").length

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Emails</h1>
          <p className="mt-1 text-muted-foreground">Manage your email campaigns and automations</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Compose Email
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Sent</CardDescription>
            <CheckCircle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{sentCount}</div>
            <p className="text-xs text-muted-foreground">emails delivered</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Scheduled</CardDescription>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{scheduledCount}</div>
            <p className="text-xs text-muted-foreground">emails queued</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Failed</CardDescription>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{failedCount}</div>
            <p className="text-xs text-muted-foreground">delivery failures</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Email History</CardTitle>
                <CardDescription>Recent emails sent from your account</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredEmails.map((email) => (
                <div key={email.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-foreground">{email.subject}</p>
                      <p className="text-sm text-muted-foreground">
                        To: {email.recipient} • {email.sentAt}
                      </p>
                    </div>
                  </div>
                  <div className="ml-4 flex items-center gap-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                        email.status === "Sent"
                          ? "bg-accent/10 text-accent"
                          : email.status === "Scheduled"
                          ? "bg-yellow-500/10 text-yellow-500"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {email.status}
                    </span>
                    {email.status === "Sent" && (
                      <span className="text-sm text-muted-foreground">{email.openRate} open rate</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Email Templates</CardTitle>
            <CardDescription>Quick start with pre-built templates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {emailTemplates.map((template) => (
              <button
                key={template.name}
                className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-accent/50 hover:bg-card"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                  <Send className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{template.name}</p>
                  <p className="text-xs text-muted-foreground">{template.description}</p>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
