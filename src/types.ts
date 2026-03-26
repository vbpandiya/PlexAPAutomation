export type MatchStatus = 'Fully Matched' | 'Unmatched' | 'Exception';

export interface LineItem {
  id: string;
  partNo: string;
  description: string;
  poQty: number;
  poPrice: number;
  receiptQty: number;
  invoiceQty: number;
  invoicePrice: number;
}

export interface DocumentSummary {
  id: string;
  date: string;
  total?: number;
}

export interface MatchRecord {
  id: string;
  vendor: string;
  poNo: string;
  poDate: string;
  shipper: string;
  shipperDate: string;
  apInvoiceNo: string;
  apInvoiceDate: string;
  supplierInvoiceNo: string;
  supplierInvoiceDate: string;
  currency: string;
  foreignAmount: number;
  baseAmount: number;
  status: MatchStatus;
  statusCategory: string;
  variance: number;
  exceptionNote: string;
  supplierInvoiceUrl: string;
  
  // Keep existing for MatchDetail compatibility if needed, or update MatchDetail
  invoice: DocumentSummary;
  po: DocumentSummary;
  receipt: DocumentSummary;
  lineItems: LineItem[];
}
