export type Language = "en" | "sk" | "fr"

export type Template = "modern" | "classic" | "minimal" | "bold"

export interface LineItem {
  id: string
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface InvoiceData {
  // Business Info
  businessName: string
  businessEmail: string
  businessAddress: string
  businessPhone: string
  businessLogo: string | null
  
  // Client Info
  clientName: string
  clientEmail: string
  clientAddress: string
  clientCountry: string
  
  // Invoice Details
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  currency: string
  
  // Line Items
  items: LineItem[]
  
  // Calculations
  subtotal: number
  taxRate: number
  taxAmount: number
  total: number
  
  // Settings
  language: Language
  template: Template
  notes: string
  paymentTerms: string
}

export const defaultInvoiceData: InvoiceData = {
  businessName: "",
  businessEmail: "",
  businessAddress: "",
  businessPhone: "",
  businessLogo: null,
  
  clientName: "",
  clientEmail: "",
  clientAddress: "",
  clientCountry: "US",
  
  invoiceNumber: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  currency: "USD",
  
  items: [
    { id: "1", description: "", quantity: 1, rate: 0, amount: 0 }
  ],
  
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  total: 0,
  
  language: "en",
  template: "modern",
  notes: "",
  paymentTerms: "Net 30"
}

// Tax rates by country
export const countryTaxRates: Record<string, { rate: number; name: string }> = {
  US: { rate: 0, name: "Sales Tax" },
  CA: { rate: 5, name: "GST" },
  GB: { rate: 20, name: "VAT" },
  DE: { rate: 19, name: "MwSt" },
  FR: { rate: 20, name: "TVA" },
  SK: { rate: 20, name: "DPH" },
  AT: { rate: 20, name: "USt" },
  NL: { rate: 21, name: "BTW" },
  IT: { rate: 22, name: "IVA" },
  ES: { rate: 21, name: "IVA" },
  AU: { rate: 10, name: "GST" },
  JP: { rate: 10, name: "JCT" },
  IN: { rate: 18, name: "GST" },
}

// Currency symbols
export const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "C$",
  AUD: "A$",
  JPY: "¥",
  INR: "₹",
  CHF: "CHF",
}

// Translations
export const translations: Record<Language, Record<string, string>> = {
  en: {
    invoice: "INVOICE",
    billTo: "Bill To",
    from: "From",
    invoiceNumber: "Invoice Number",
    invoiceDate: "Invoice Date",
    dueDate: "Due Date",
    description: "Description",
    quantity: "Qty",
    rate: "Rate",
    amount: "Amount",
    subtotal: "Subtotal",
    tax: "Tax",
    total: "Total",
    notes: "Notes",
    paymentTerms: "Payment Terms",
    thankYou: "Thank you for your business!",
  },
  sk: {
    invoice: "FAKTÚRA",
    billTo: "Odberateľ",
    from: "Dodávateľ",
    invoiceNumber: "Číslo faktúry",
    invoiceDate: "Dátum vystavenia",
    dueDate: "Dátum splatnosti",
    description: "Popis",
    quantity: "Množstvo",
    rate: "Cena",
    amount: "Suma",
    subtotal: "Medzisúčet",
    tax: "DPH",
    total: "Celkom",
    notes: "Poznámky",
    paymentTerms: "Platobné podmienky",
    thankYou: "Ďakujeme za vašu dôveru!",
  },
  fr: {
    invoice: "FACTURE",
    billTo: "Facturer à",
    from: "De",
    invoiceNumber: "Numéro de facture",
    invoiceDate: "Date de facture",
    dueDate: "Date d'échéance",
    description: "Description",
    quantity: "Qté",
    rate: "Prix",
    amount: "Montant",
    subtotal: "Sous-total",
    tax: "TVA",
    total: "Total",
    notes: "Notes",
    paymentTerms: "Conditions de paiement",
    thankYou: "Merci pour votre confiance!",
  },
}
