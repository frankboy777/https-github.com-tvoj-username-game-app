"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, Sparkles, Upload } from "lucide-react"
import type { InvoiceData, LineItem, Language, Template } from "@/lib/invoice-types"
import { countryTaxRates, currencySymbols } from "@/lib/invoice-types"

interface InvoiceFormProps {
  data: InvoiceData
  onChange: (data: InvoiceData) => void
  onAISuggest: (field: string) => void
  isLoadingAI: boolean
}

const countries = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "SK", name: "Slovakia" },
  { code: "AT", name: "Austria" },
  { code: "NL", name: "Netherlands" },
  { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" },
  { code: "AU", name: "Australia" },
  { code: "JP", name: "Japan" },
  { code: "IN", name: "India" },
]

const currencies = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "INR", name: "Indian Rupee" },
  { code: "CHF", name: "Swiss Franc" },
]

const templates: { id: Template; name: string }[] = [
  { id: "modern", name: "Modern" },
  { id: "classic", name: "Classic" },
  { id: "minimal", name: "Minimal" },
  { id: "bold", name: "Bold" },
]

const languages: { id: Language; name: string }[] = [
  { id: "en", name: "English" },
  { id: "sk", name: "Slovak" },
  { id: "fr", name: "French" },
]

export function InvoiceForm({ data, onChange, onAISuggest, isLoadingAI }: InvoiceFormProps) {
  const [logoPreview, setLogoPreview] = useState<string | null>(data.businessLogo)

  const updateField = <K extends keyof InvoiceData>(field: K, value: InvoiceData[K]) => {
    const newData = { ...data, [field]: value }
    
    // Auto-calculate tax when country changes
    if (field === "clientCountry") {
      const country = value as string
      const taxInfo = countryTaxRates[country]
      if (taxInfo) {
        newData.taxRate = taxInfo.rate
        newData.taxAmount = (newData.subtotal * taxInfo.rate) / 100
        newData.total = newData.subtotal + newData.taxAmount
      }
    }
    
    onChange(newData)
  }

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    const newItems = data.items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value }
        if (field === "quantity" || field === "rate") {
          updated.amount = updated.quantity * updated.rate
        }
        return updated
      }
      return item
    })
    
    const subtotal = newItems.reduce((sum, item) => sum + item.amount, 0)
    const taxAmount = (subtotal * data.taxRate) / 100
    
    onChange({
      ...data,
      items: newItems,
      subtotal,
      taxAmount,
      total: subtotal + taxAmount,
    })
  }

  const addLineItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { id: crypto.randomUUID(), description: "", quantity: 1, rate: 0, amount: 0 }
      ]
    })
  }

  const removeLineItem = (id: string) => {
    if (data.items.length === 1) return
    const newItems = data.items.filter(item => item.id !== id)
    const subtotal = newItems.reduce((sum, item) => sum + item.amount, 0)
    const taxAmount = (subtotal * data.taxRate) / 100
    
    onChange({
      ...data,
      items: newItems,
      subtotal,
      taxAmount,
      total: subtotal + taxAmount,
    })
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setLogoPreview(result)
        updateField("businessLogo", result)
      }
      reader.readAsDataURL(file)
    }
  }

  const symbol = currencySymbols[data.currency] || "$"

  return (
    <div className="space-y-6">
      {/* Settings Bar */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4 p-4">
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">Template</Label>
            <Select value={data.template} onValueChange={(v: Template) => updateField("template", v)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {templates.map(t => (
                  <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">Language</Label>
            <Select value={data.language} onValueChange={(v: Language) => updateField("language", v)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map(l => (
                  <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">Currency</Label>
            <Select value={data.currency} onValueChange={(v) => updateField("currency", v)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map(c => (
                  <SelectItem key={c.code} value={c.code}>{c.code} - {c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Business Info */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Your Business</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAISuggest("business")}
              disabled={isLoadingAI}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              AI Suggest
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <Label className="mb-2 block text-sm">Logo</Label>
              <div className="relative">
                {logoPreview ? (
                  <div className="group relative h-20 w-20 overflow-hidden rounded-lg border border-border">
                    <img src={logoPreview} alt="Logo" className="h-full w-full object-contain" />
                    <button
                      onClick={() => {
                        setLogoPreview(null)
                        updateField("businessLogo", null)
                      }}
                      className="absolute inset-0 flex items-center justify-center bg-background/80 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </button>
                  </div>
                ) : (
                  <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border hover:border-accent">
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="mt-1 text-xs text-muted-foreground">Upload</span>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                )}
              </div>
            </div>
            
            <div className="flex-1 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={data.businessName}
                  onChange={(e) => updateField("businessName", e.target.value)}
                  placeholder="Your Company Name"
                />
              </div>
              <div>
                <Label htmlFor="businessEmail">Email</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  value={data.businessEmail}
                  onChange={(e) => updateField("businessEmail", e.target.value)}
                  placeholder="email@company.com"
                />
              </div>
              <div>
                <Label htmlFor="businessAddress">Address</Label>
                <Input
                  id="businessAddress"
                  value={data.businessAddress}
                  onChange={(e) => updateField("businessAddress", e.target.value)}
                  placeholder="123 Business St, City"
                />
              </div>
              <div>
                <Label htmlFor="businessPhone">Phone</Label>
                <Input
                  id="businessPhone"
                  value={data.businessPhone}
                  onChange={(e) => updateField("businessPhone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Client Info */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Client Details</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAISuggest("client")}
              disabled={isLoadingAI}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              AI Suggest
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="clientName">Client Name</Label>
            <Input
              id="clientName"
              value={data.clientName}
              onChange={(e) => updateField("clientName", e.target.value)}
              placeholder="Client Company Name"
            />
          </div>
          <div>
            <Label htmlFor="clientEmail">Email</Label>
            <Input
              id="clientEmail"
              type="email"
              value={data.clientEmail}
              onChange={(e) => updateField("clientEmail", e.target.value)}
              placeholder="client@company.com"
            />
          </div>
          <div>
            <Label htmlFor="clientAddress">Address</Label>
            <Input
              id="clientAddress"
              value={data.clientAddress}
              onChange={(e) => updateField("clientAddress", e.target.value)}
              placeholder="456 Client Ave, City"
            />
          </div>
          <div>
            <Label htmlFor="clientCountry">Country</Label>
            <Select value={data.clientCountry} onValueChange={(v) => updateField("clientCountry", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {countries.map(c => (
                  <SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {data.taxRate > 0 && (
              <p className="mt-1 text-xs text-muted-foreground">
                Auto tax: {countryTaxRates[data.clientCountry]?.name} {data.taxRate}%
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Invoice Details */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="invoiceNumber">Invoice Number</Label>
            <Input
              id="invoiceNumber"
              value={data.invoiceNumber}
              onChange={(e) => updateField("invoiceNumber", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="invoiceDate">Invoice Date</Label>
            <Input
              id="invoiceDate"
              type="date"
              value={data.invoiceDate}
              onChange={(e) => updateField("invoiceDate", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={data.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Line Items */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Line Items</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAISuggest("items")}
              disabled={isLoadingAI}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              AI Suggest Services
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground">
              <div className="col-span-5">Description</div>
              <div className="col-span-2">Qty</div>
              <div className="col-span-2">Rate</div>
              <div className="col-span-2">Amount</div>
              <div className="col-span-1"></div>
            </div>
            
            {data.items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-2">
                <div className="col-span-5">
                  <Input
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                    placeholder="Service description..."
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.rate}
                    onChange={(e) => updateLineItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div className="col-span-2 flex items-center text-sm">
                  {symbol}{item.amount.toFixed(2)}
                </div>
                <div className="col-span-1 flex items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLineItem(item.id)}
                    disabled={data.items.length === 1}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="outline" onClick={addLineItem} className="mt-4 gap-2">
            <Plus className="h-4 w-4" />
            Add Line Item
          </Button>

          {/* Totals */}
          <div className="mt-6 flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{symbol}{data.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {countryTaxRates[data.clientCountry]?.name || "Tax"} ({data.taxRate}%)
                </span>
                <span>{symbol}{data.taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 font-medium">
                <span>Total</span>
                <span className="text-accent">{symbol}{data.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Additional Info</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="paymentTerms">Payment Terms</Label>
            <Input
              id="paymentTerms"
              value={data.paymentTerms}
              onChange={(e) => updateField("paymentTerms", e.target.value)}
              placeholder="Net 30"
            />
          </div>
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={data.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Additional notes for the client..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
