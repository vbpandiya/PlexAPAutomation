import { useState } from 'react';
import { MatchRecord } from '../types';
import { Calendar, ChevronDown, Paperclip, Search, X } from 'lucide-react';

interface DashboardProps {
  matches: MatchRecord[];
  onSelectMatch: (id: string) => void;
}

export function Dashboard({ matches, onSelectMatch }: DashboardProps) {
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedInvoiceUrl, setSelectedInvoiceUrl] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Filters Section */}
      <div className="bg-[#F2F2F2] border-b border-gray-300 text-sm font-['Arial']">
        <div className="grid grid-cols-[1fr_1fr_1fr] gap-x-4 gap-y-2 p-2 border-b border-white">
          {/* Row 1 */}
          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">Supplier</label>
            <div className="flex items-center">
              <input type="text" className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32" />
              <button className="bg-[#F0A32F] p-1 border border-[#F0A32F] text-white ml-1">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">PO No</label>
            <input type="text" className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32" />
          </div>

          <div className="flex items-center justify-end gap-2 pr-4">
            <label className="text-gray-700">PO Date</label>
            <div className="flex items-center">
              <input type="text" className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-24" placeholder="YYYY-MM-DD" />
              <button className="bg-[#F0A32F] p-1 border border-[#F0A32F] text-white ml-1">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">Void</label>
            <select className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32 text-gray-700">
              <option>No</option>
              <option>Yes</option>
              <option>Both</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">Currency</label>
            <select className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32 text-gray-700">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>CAD</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pr-4">
            <label className="text-gray-700">Invoice No</label>
            <input type="text" className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32" />
          </div>

          {/* Row 3 */}
          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">Invoice Date</label>
            <div className="flex items-center">
              <input type="text" className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-24" placeholder="YYYY-MM-DD" />
              <button className="bg-[#F0A32F] p-1 border border-[#F0A32F] text-white ml-1">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pr-4 border-r border-gray-300">
            <label className="text-gray-700">Status</label>
            <select className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32 text-gray-700">
              <option>All</option>
              <option>Matched</option>
              <option>Exception</option>
              <option>Pending</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pr-4">
            <label className="text-gray-700">Match Status</label>
            <select className="border border-gray-400 bg-white px-2 py-0.5 outline-none w-32 text-gray-700">
              <option>All</option>
              <option>Fully Matched</option>
              <option>Unmatched</option>
              <option>Exception</option>
            </select>
          </div>
        </div>

        {/* Filter Actions */}
        <div className="flex items-center justify-end gap-4 p-2 bg-[#EAEAEA]">
          <a href="#" className="text-[#1E7398] hover:underline">Show all filters</a>
          <a href="#" className="text-[#1E7398] hover:underline">Save As Default</a>
          <button 
            className="bg-[#F0A32F] hover:bg-[#E0931F] text-white px-6 py-1 border border-[#D0830F] shadow-sm"
            onClick={() => setHasSearched(true)}
          >
            Search
          </button>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-[#CBE4F0] border-b border-[#A9D0E3] px-4 py-1.5 flex flex-wrap items-center gap-2 text-[#1E7398] font-['Arial'] text-[12px] font-bold">
        <button className="px-3 py-1 rounded hover:bg-[#0971A1] hover:text-white transition-colors">Run 3-Way Match</button>
        <button className="px-3 py-1 rounded hover:bg-[#0971A1] hover:text-white transition-colors">Re-Process</button>
        <button className="px-3 py-1 rounded hover:bg-[#0971A1] hover:text-white transition-colors">Revoke Matching</button>
        <button className="px-3 py-1 rounded hover:bg-[#0971A1] hover:text-white transition-colors">Upload Supplier Invoices</button>
        <button className="px-3 py-1 rounded hover:bg-[#0971A1] hover:text-white transition-colors">Fetch EDI</button>
      </div>

      {/* Grid Area */}
      <div className="p-4 flex-1 overflow-auto bg-white">
        <div className="flex items-center gap-2 mb-2 text-sm text-gray-700">
          <input type="checkbox" className="border-gray-400" />
          <span>Estimated Price</span>
        </div>

        <div className="border border-gray-300 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300 text-sm">
            <thead className="bg-[#5D6770] text-white">
              <tr>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">PO No</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">PO Date</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Shipper</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Shipper Date</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">AP Invoice No</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">AP Invoice Date</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Supplier Invoice No</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Supplier Invoice Date</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Currency</th>
                <th scope="col" className="px-2 py-2 text-right font-normal border-r border-gray-400 whitespace-nowrap">Foreign Amount</th>
                <th scope="col" className="px-2 py-2 text-right font-normal border-r border-gray-400 whitespace-nowrap">Base Amount</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Status</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Status Category</th>
                <th scope="col" className="px-2 py-2 text-right font-normal border-r border-gray-400 whitespace-nowrap">Variance</th>
                <th scope="col" className="px-2 py-2 text-left font-normal border-r border-gray-400 whitespace-nowrap">Exception Note</th>
                <th scope="col" className="px-2 py-2 text-center font-normal whitespace-nowrap">Supplier Invoice</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {!hasSearched ? (
                <tr>
                  <td colSpan={16} className="px-4 py-8 text-left text-gray-800 text-base">
                    Type your search criteria above, then press Search to find matching items.
                  </td>
                </tr>
              ) : (
                matches.map((match) => (
                  <tr 
                    key={match.id} 
                    className="hover:bg-blue-50 cursor-pointer"
                  >
                    <td className="px-2 py-1.5 whitespace-nowrap text-[#1E7398] hover:underline" onClick={() => onSelectMatch(match.id)}>{match.poNo}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.poDate}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-[#1E7398] hover:underline" onClick={() => onSelectMatch(match.id)}>{match.shipper}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.shipperDate}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-[#1E7398] hover:underline" onClick={() => onSelectMatch(match.id)}>{match.apInvoiceNo}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.apInvoiceDate}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.supplierInvoiceNo}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.supplierInvoiceDate}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.currency}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-right" onClick={() => onSelectMatch(match.id)}>{match.foreignAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-right" onClick={() => onSelectMatch(match.id)}>{match.baseAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>
                      <span className={match.status === 'Fully Matched' ? 'text-green-600' : match.status === 'Exception' ? 'text-red-600' : 'text-gray-600'}>
                        {match.status}
                      </span>
                    </td>
                    <td className="px-2 py-1.5 whitespace-nowrap" onClick={() => onSelectMatch(match.id)}>{match.statusCategory}</td>
                    <td className={`px-2 py-1.5 whitespace-nowrap text-right ${match.variance !== 0 ? 'text-red-600' : ''}`} onClick={() => onSelectMatch(match.id)}>
                      {match.variance !== 0 ? match.variance.toLocaleString(undefined, { minimumFractionDigits: 2 }) : '0.00'}
                    </td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-red-600" onClick={() => onSelectMatch(match.id)}>{match.exceptionNote}</td>
                    <td className="px-2 py-1.5 whitespace-nowrap text-center">
                      <button 
                        className="text-[#1E7398] hover:text-[#0971A1] p-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedInvoiceUrl(match.supplierInvoiceUrl);
                        }}
                      >
                        <Paperclip className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Invoice Modal */}
      {selectedInvoiceUrl && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Supplier Invoice</h3>
              <button 
                onClick={() => setSelectedInvoiceUrl(null)}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 p-4 overflow-auto bg-gray-100 flex items-center justify-center">
              <img 
                src={selectedInvoiceUrl} 
                alt="Supplier Invoice" 
                className="max-w-full max-h-full object-contain shadow-sm border border-gray-300 bg-white"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
