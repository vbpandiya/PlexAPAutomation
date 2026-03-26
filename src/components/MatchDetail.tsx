import { MatchRecord } from '../types';
import { StatusBadge } from './StatusBadge';
import { ArrowLeft, FileText, FileCheck, Truck, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

interface MatchDetailProps {
  match: MatchRecord;
  onBack: () => void;
  onResolve: (id: string) => void;
}

export function MatchDetail({ match, onBack, onResolve }: MatchDetailProps) {
  const hasPriceException = match.lineItems.some(item => item.poPrice !== item.invoicePrice);
  const hasQtyException = match.lineItems.some(item => item.poQty !== item.receiptQty || item.receiptQty !== item.invoiceQty);

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-auto">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white sticky top-0 z-10">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Queue
        </button>
        
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-slate-900">{match.vendor}</h1>
              <StatusBadge status={match.status} />
            </div>
            <p className="text-sm text-slate-500">Match ID: {match.id} â¢ Created on {match.invoice.date}</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">
              Route for Review
            </button>
            {match.status !== 'Fully Matched' && (
              <button 
                onClick={() => onResolve(match.id)}
                className="px-4 py-2 text-sm font-medium text-white bg-[#005596] rounded-md hover:bg-[#004070] shadow-sm"
              >
                Force Match & Approve
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto w-full space-y-6">
        {/* Document Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PO Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 text-[#005596] rounded-md">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Purchase Order</h3>
                <p className="text-xs text-slate-500">{match.po.id}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Date:</span>
                <span className="font-medium text-slate-900">{match.po.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total:</span>
                <span className="font-medium text-slate-900">${match.po.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          {/* Receipt Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-md">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Goods Receipt</h3>
                <p className="text-xs text-slate-500">{match.receipt.id}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Date:</span>
                <span className="font-medium text-slate-900">{match.receipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-medium text-emerald-600">Received</span>
              </div>
            </div>
          </div>

          {/* Invoice Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-md">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Vendor Invoice</h3>
                <p className="text-xs text-slate-500">{match.invoice.id}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Date:</span>
                <span className="font-medium text-slate-900">{match.invoice.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total:</span>
                <span className="font-medium text-slate-900">${match.invoice.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Exception Summary Banner */}
        {match.status === 'Exception' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-red-800">Match Exceptions Detected</h4>
              <ul className="mt-1 text-sm text-red-700 list-disc list-inside">
                {hasPriceException && <li>Invoice unit price does not match Purchase Order price.</li>}
                {hasQtyException && <li>Quantity billed on invoice does not match quantity received.</li>}
              </ul>
            </div>
          </div>
        )}

        {/* Line Items Table */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h3 className="text-base font-semibold text-slate-900">Line Item Reconciliation</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Item Details</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider bg-blue-50/50">PO (Qty @ Price)</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider bg-emerald-50/50">Receipt (Qty)</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider bg-purple-50/50">Invoice (Qty @ Price)</th>
                  <th scope="col" className="px-6 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {match.lineItems.map((item) => {
                  const qtyMatch = item.poQty === item.receiptQty && item.receiptQty === item.invoiceQty;
                  const priceMatch = item.poPrice === item.invoicePrice;
                  const isPerfect = qtyMatch && priceMatch;

                  return (
                    <tr key={item.id} className={!isPerfect ? 'bg-red-50/30' : ''}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-900">{item.partNo}</div>
                        <div className="text-sm text-slate-500">{item.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right bg-blue-50/10">
                        <div className="font-medium text-slate-900">{item.poQty}</div>
                        <div className="text-slate-500">@ ${item.poPrice.toFixed(2)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right bg-emerald-50/10">
                        <div className={`font-medium ${!qtyMatch ? 'text-red-600 font-bold' : 'text-slate-900'}`}>
                          {item.receiptQty}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right bg-purple-50/10">
                        <div className={`font-medium ${!qtyMatch ? 'text-red-600 font-bold' : 'text-slate-900'}`}>
                          {item.invoiceQty}
                        </div>
                        <div className={!priceMatch ? 'text-red-600 font-bold' : 'text-slate-500'}>
                          @ ${item.invoicePrice.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {isPerfect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 text-red-500 mx-auto" />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Totals Footer */}
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">PO Total:</span>
                <span className="font-medium text-slate-900">${match.po.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Invoice Total:</span>
                <span className="font-medium text-slate-900">${match.invoice.total?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                <span className="font-semibold text-slate-900">Variance:</span>
                <span className={`font-semibold ${match.variance !== 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  ${Math.abs(match.variance).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
