"use client"

import { forwardRef } from "react"
import type { InvoiceData } from "@/lib/invoice-types"
import { translations, currencySymbols, countryTaxRates } from "@/lib/invoice-types"
import { cn } from "@/lib/utils"

interface InvoicePreviewProps {
  data: InvoiceData
}

export const InvoicePreview = forwardRef<HTMLDivElement, InvoicePreviewProps>(
  function InvoicePreview({ data }, ref) {
    const t = translations[data.language]
    const symbol = currencySymbols[data.currency] || "$"
    const taxName = countryTaxRates[data.clientCountry]?.name || "Tax"

    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr)
      if (data.language === "sk") {
        return date.toLocaleDateString("sk-SK")
      } else if (data.language === "fr") {
        return date.toLocaleDateString("fr-FR")
      }
      return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    }

    // Template styles
    const templateStyles = {
      modern: {
        accent: "text-accent",
        accentBg: "bg-accent/10",
        headerBg: "bg-secondary/50",
        border: "border-border",
      },
      classic: {
        accent: "text-foreground",
        accentBg: "bg-secondary",
        headerBg: "bg-secondary",
        border: "border-border",
      },
      minimal: {
        accent: "text-foreground",
        accentBg: "bg-transparent",
        headerBg: "bg-transparent border-b",
        border: "border-border/50",
      },
      bold: {
        accent: "text-accent",
        accentBg: "bg-accent text-accent-foreground",
        headerBg: "bg-accent/20",
        border: "border-accent/30",
      },
    }

    const style = templateStyles[data.template]

    return (
      <div
        ref={ref}
        className={cn(
          "mx-auto w-full max-w-2xl rounded-lg border bg-card p-8 shadow-lg",
          style.border
        )}
        id="invoice-preview"
      >
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div className="flex items-center gap-4">
            {data.businessLogo ? (
              <img
                src={data.businessLogo}
                alt="Logo"
                className="h-16 w-16 object-contain"
              />
            ) : (
              <div className={cn("flex h-16 w-16 items-center justify-center rounded-lg", style.accentBg)}>
                <span className={cn("text-2xl font-bold", data.template === "bold" ? "text-accent-foreground" : style.accent)}>
                  {data.businessName.charAt(0) || "?"}
                </span>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {data.businessName || "Your Business"}
              </h2>
              {data.businessEmail && (
                <p className="text-sm text-muted-foreground">{data.businessEmail}</p>
              )}
            </div>
          </div>
          <div className="text-right">
            <h1 className={cn("text-3xl font-bold", style.accent)}>{t.invoice}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.invoiceNumber}
            </p>
          </div>
        </div>

        {/* Business & Client Info */}
        <div className="mb-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.from}
            </h3>
            <div className="text-sm">
              <p className="font-medium text-foreground">{data.businessName || "-"}</p>
              <p className="text-muted-foreground">{data.businessAddress || "-"}</p>
              <p className="text-muted-foreground">{data.businessPhone}</p>
              <p className="text-muted-foreground">{data.businessEmail}</p>
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.billTo}
            </h3>
            <div className="text-sm">
              <p className="font-medium text-foreground">{data.clientName || "-"}</p>
              <p className="text-muted-foreground">{data.clientAddress || "-"}</p>
              <p className="text-muted-foreground">{data.clientEmail}</p>
            </div>
          </div>
        </div>

        {/* Invoice Details */}
        <div className={cn("mb-8 rounded-lg p-4", style.headerBg)}>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">{t.invoiceNumber}</p>
              <p className="font-medium text-foreground">{data.invoiceNumber}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{t.invoiceDate}</p>
              <p className="font-medium text-foreground">{formatDate(data.invoiceDate)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{t.dueDate}</p>
              <p className="font-medium text-foreground">{formatDate(data.dueDate)}</p>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-8">
          <div className={cn("grid grid-cols-12 gap-4 border-b pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground", style.border)}>
            <div className="col-span-6">{t.description}</div>
            <div className="col-span-2 text-right">{t.quantity}</div>
            <div className="col-span-2 text-right">{t.rate}</div>
            <div className="col-span-2 text-right">{t.amount}</div>
          </div>
          <div className={cn("divide-y", style.border)}>
            {data.items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 py-3 text-sm">
                <div className="col-span-6 text-foreground">
                  {item.description || "-"}
                </div>
                <div className="col-span-2 text-right text-muted-foreground">
                  {item.quantity}
                </div>
                <div className="col-span-2 text-right text-muted-foreground">
                  {symbol}{item.rate.toFixed(2)}
                </div>
                <div className="col-span-2 text-right font-medium text-foreground">
                  {symbol}{item.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="mb-8 flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t.subtotal}</span>
              <span className="text-foreground">{symbol}{data.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{taxName} ({data.taxRate}%)</span>
              <span className="text-foreground">{symbol}{data.taxAmount.toFixed(2)}</span>
            </div>
            <div className={cn("flex justify-between border-t pt-2 text-lg font-bold", style.border)}>
              <span className="text-foreground">{t.total}</span>
              <span className={style.accent}>{symbol}{data.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes & Payment Terms */}
        {(data.notes || data.paymentTerms) && (
          <div className={cn("rounded-lg border p-4", style.border)}>
            {data.paymentTerms && (
              <div className="mb-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  {t.paymentTerms}:
                </span>
                <span className="ml-2 text-sm text-foreground">{data.paymentTerms}</span>
              </div>
            )}
            {data.notes && (
              <div>
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  {t.notes}:
                </span>
                <p className="mt-1 text-sm text-foreground">{data.notes}</p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className={cn("text-sm", style.accent)}>{t.thankYou}</p>
        </div>
      </div>
    )
  }
)
