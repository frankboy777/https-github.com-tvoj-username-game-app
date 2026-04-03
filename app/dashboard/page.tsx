import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Mail, MessageSquare, TrendingUp, DollarSign, Users, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "Total Revenue",
    value: "$12,450",
    change: "+12.5%",
    icon: DollarSign,
  },
  {
    title: "Invoices Sent",
    value: "34",
    change: "+8",
    icon: FileText,
  },
  {
    title: "Emails Sent",
    value: "1,234",
    change: "+156",
    icon: Mail,
  },
  {
    title: "AI Messages",
    value: "78/100",
    change: "22 left",
    icon: MessageSquare,
  },
]

const recentInvoices = [
  { id: "INV-001", client: "Acme Corp", amount: "$2,500", status: "Paid", date: "Mar 28, 2026" },
  { id: "INV-002", client: "TechStart Inc", amount: "$1,800", status: "Pending", date: "Mar 27, 2026" },
  { id: "INV-003", client: "Global Media", amount: "$3,200", status: "Paid", date: "Mar 25, 2026" },
  { id: "INV-004", client: "Design Studio", amount: "$950", status: "Overdue", date: "Mar 20, 2026" },
]

const quickActions = [
  { label: "Create Invoice", href: "/dashboard/invoices/new", icon: FileText },
  { label: "Send Email", href: "/dashboard/emails/new", icon: Mail },
  { label: "Chat with AI", href: "/chat", icon: MessageSquare },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="mt-1 flex items-center text-xs text-accent">
                <TrendingUp className="mr-1 h-3 w-3" />
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>Your latest invoice activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <FileText className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{invoice.client}</p>
                      <p className="text-sm text-muted-foreground">{invoice.id} • {invoice.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{invoice.amount}</p>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        invoice.status === "Paid"
                          ? "bg-accent/10 text-accent"
                          : invoice.status === "Pending"
                          ? "bg-yellow-500/10 text-yellow-500"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full" asChild>
              <Link href="/dashboard/invoices">
                View All Invoices
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action) => (
              <Button key={action.label} variant="outline" className="w-full justify-start" asChild>
                <Link href={action.href}>
                  <action.icon className="mr-2 h-4 w-4" />
                  {action.label}
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Usage This Month</CardTitle>
          <CardDescription>Track your AI chat messages and automation usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">AI Chat Messages</span>
                <span className="text-sm font-medium text-foreground">78 / 100</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[78%] rounded-full bg-accent" />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Email Automations</span>
                <span className="text-sm font-medium text-foreground">45 / 50</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[90%] rounded-full bg-accent" />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Invoice Generation</span>
                <span className="text-sm font-medium text-foreground">3 / 5</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[60%] rounded-full bg-accent" />
              </div>
            </div>
          </div>
          <Button className="mt-6 w-full">Upgrade for Unlimited Usage</Button>
        </CardContent>
      </Card>
    </div>
  )
}
