import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, CreditCard, Download, Zap } from "lucide-react"

const currentPlan = {
  name: "Free",
  price: "$0",
  features: ["100 AI chat messages", "5 invoices per month", "Basic email templates", "Community support"],
}

const proPlan = {
  name: "Pro",
  price: "$29",
  features: ["Unlimited AI chat", "Unlimited invoices", "Email automation", "All templates", "Priority support", "API access"],
}

const billingHistory = [
  { id: 1, date: "2026-03-01", description: "Free Plan", amount: "$0.00", status: "Paid" },
  { id: 2, date: "2026-02-01", description: "Free Plan", amount: "$0.00", status: "Paid" },
  { id: 3, date: "2026-01-01", description: "Free Plan", amount: "$0.00", status: "Paid" },
]

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing</h1>
        <p className="mt-1 text-muted-foreground">Manage your subscription and billing information</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>You are currently on the {currentPlan.name} plan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-foreground">{currentPlan.price}</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-3">
              {currentPlan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-accent">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upgrade to Pro</CardTitle>
                <CardDescription>Unlock unlimited features and priority support</CardDescription>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                Recommended
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-foreground">{proPlan.price}</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="mb-6 space-y-3">
              {proPlan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full">
              <Zap className="mr-2 h-4 w-4" />
              Upgrade to Pro
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Manage your payment information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <CreditCard className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-foreground">No payment method</p>
                <p className="text-sm text-muted-foreground">Add a payment method to upgrade</p>
              </div>
            </div>
            <Button variant="outline">Add Payment Method</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>View and download your past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Description</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {billingHistory.map((item) => (
                  <tr key={item.id} className="border-b border-border last:border-0">
                    <td className="py-4 text-foreground">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="py-4 text-foreground">{item.description}</td>
                    <td className="py-4 text-foreground">{item.amount}</td>
                    <td className="py-4">
                      <span className="inline-block rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
