"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { InvoiceForm } from "@/components/invoice/invoice-form"
import { InvoicePreview } from "@/components/invoice/invoice-preview"
import { FileText, Download, ArrowLeft, Eye, Edit } from "lucide-react"
import type { InvoiceData } from "@/lib/invoice-types"
import { defaultInvoiceData } from "@/lib/invoice-types"

export default function NewInvoicePage() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoiceData)
  const [isLoadingAI, setIsLoadingAI] = useState(false)
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit")
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const handleAISuggest = useCallback(async (field: string) => {
    setIsLoadingAI(true)
    try {
      const response = await fetch("/api/invoice/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, currentData: invoiceData }),
      })
      
      if (response.ok) {
        const suggestions = await response.json()
        
        if (field === "business" && suggestions.business) {
          setInvoiceData(prev => ({
            ...prev,
            businessName: suggestions.business.name || prev.businessName,
            businessEmail: suggestions.business.email || prev.businessEmail,
            businessAddress: suggestions.business.address || prev.businessAddress,
            businessPhone: suggestions.business.phone || prev.businessPhone,
          }))
        } else if (field === "client" && suggestions.client) {
          setInvoiceData(prev => ({
            ...prev,
            clientName: suggestions.client.name || prev.clientName,
            clientEmail: suggestions.client.email || prev.clientEmail,
            clientAddress: suggestions.client.address || prev.clientAddress,
          }))
        } else if (field === "items" && suggestions.items) {
          const newItems = suggestions.items.map((item: { description: string; quantity: number; rate: number }) => ({
            id: crypto.randomUUID(),
            description: item.description,
            quantity: item.quantity,
            rate: item.rate,
            amount: item.quantity * item.rate,
          }))
          const subtotal = newItems.reduce((sum: number, item: { amount: number }) => sum + item.amount, 0)
          const taxAmount = (subtotal * invoiceData.taxRate) / 100
          setInvoiceData(prev => ({
            ...prev,
            items: newItems,
            subtotal,
            taxAmount,
            total: subtotal + taxAmount,
          }))
        }
      }
    } catch (error) {
      console.error("AI suggestion error:", error)
    } finally {
      setIsLoadingAI(false)
    }
  }, [invoiceData])

  const handleDownloadPDF = useCallback(async () => {
    setIsGeneratingPDF(true)
    try {
      const { jsPDF } = await import("jspdf")
      const html2canvas = (await import("html2canvas")).default
      
      const element = document.getElementById("invoice-preview")
      if (!element) return

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const imgY = 10

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio)
      pdf.save(`${invoiceData.invoiceNumber}.pdf`)
    } catch (error) {
      console.error("PDF generation error:", error)
    } finally {
      setIsGeneratingPDF(false)
    }
  }, [invoiceData.invoiceNumber])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                <FileText className="h-4 w-4 text-accent-foreground" />
              </div>
              <span className="text-lg font-semibold text-foreground">InvoiceAI</span>
            </Link>
            <div className="hidden items-center gap-1 md:flex">
              <span className="text-muted-foreground">/</span>
              <span className="text-sm text-muted-foreground">New Invoice</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile Tab Switcher */}
            <div className="flex rounded-lg border border-border p-1 md:hidden">
              <button
                onClick={() => setActiveTab("edit")}
                className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm ${
                  activeTab === "edit"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <Edit className="h-4 w-4" />
                Edit
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm ${
                  activeTab === "preview"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>
            </div>

            <Button
              onClick={handleDownloadPDF}
              disabled={isGeneratingPDF}
              className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Download className="h-4 w-4" />
              {isGeneratingPDF ? "Generating..." : "Download PDF"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form - Hidden on mobile when preview is active */}
          <div className={`${activeTab === "preview" ? "hidden md:block" : ""}`}>
            <InvoiceForm
              data={invoiceData}
              onChange={setInvoiceData}
              onAISuggest={handleAISuggest}
              isLoadingAI={isLoadingAI}
            />
          </div>

          {/* Preview - Hidden on mobile when edit is active */}
          <div className={`${activeTab === "edit" ? "hidden md:block" : ""}`}>
            <div className="sticky top-20">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Preview</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="capitalize">{invoiceData.template}</span>
                  <span>|</span>
                  <span className="uppercase">{invoiceData.language}</span>
                </div>
              </div>
              <div className="overflow-auto rounded-lg border border-border bg-white p-4">
                <InvoicePreview ref={previewRef} data={invoiceData} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Back Link */}
      <div className="mx-auto max-w-7xl px-4 pb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
