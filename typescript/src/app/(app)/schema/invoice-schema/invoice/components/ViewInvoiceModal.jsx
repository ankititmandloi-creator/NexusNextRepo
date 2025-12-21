'use client'

import { Button } from '@/components/button'
import { Badge } from '@/components/badge'

export default function ViewInvoiceModal({ isOpen, onClose, invoiceDetails, getStatusColor }) {
  if (!isOpen || !invoiceDetails) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm overflow-hidden">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Invoice</h2>
            <div className="text-lg font-semibold text-zinc-700 dark:text-zinc-300">
              Invoice #{invoiceDetails.invoiceNumber}
            </div>
          </div>
          <Badge color={getStatusColor(invoiceDetails.status)} className="text-base px-4 py-2">
            {invoiceDetails.status}
          </Badge>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Dates and Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Invoice Date</div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {invoiceDetails.invoiceDate}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Claim Date</div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {invoiceDetails.claimDate}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Validated By</div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {invoiceDetails.validatedBy}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Loyalty Points</div>
              <div className="text-sm font-semibold text-lime-600 dark:text-lime-400">
                {invoiceDetails.loyaltyPoints}
              </div>
            </div>
          </div>

          {/* Supplier Details */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Supplier Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                {invoiceDetails.supplierDetails.name} ({invoiceDetails.supplierDetails.code})
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.supplierDetails.address}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.supplierDetails.city}, {invoiceDetails.supplierDetails.district}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.supplierDetails.state}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                Mobile Number: {invoiceDetails.supplierDetails.mobileNumber}
              </div>
            </div>
          </div>

          {/* Buyer Details */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Buyer Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                {invoiceDetails.buyerDetails.name} ({invoiceDetails.buyerDetails.code})
              </div>
              <div className="flex gap-3 text-xs">
                <span className="text-zinc-600 dark:text-zinc-400">
                  Portal Access ({invoiceDetails.buyerDetails.portalAccess})
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  Customer Status ({invoiceDetails.buyerDetails.customerStatus})
                </span>
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.buyerDetails.address}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.buyerDetails.city}, {invoiceDetails.buyerDetails.district}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                {invoiceDetails.buyerDetails.state}
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                Mobile Number: {invoiceDetails.buyerDetails.mobileNumber}
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
              <thead className="bg-zinc-50 dark:bg-zinc-900">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Quantity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Unit
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Rate
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-700">
                {invoiceDetails.lineItems.map((item, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.description}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        Code: {item.code}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        HSN: {item.hsn}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                      {item.quantity}
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                      {item.unit}
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                      {item.rate.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                      {item.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-lime-600 dark:text-lime-400 font-semibold">
                      {item.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Invoice Image */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Invoice Image
            </h3>
            {invoiceDetails.invoiceImage ? (
              <img
                src={invoiceDetails.invoiceImage}
                alt="Invoice"
                className="max-w-full h-auto rounded border border-zinc-200 dark:border-zinc-700"
              />
            ) : (
              <div className="text-sm text-zinc-500 dark:text-zinc-400 italic">
                No image available
              </div>
            )}
          </div>

          {/* Total Section */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                Total
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Quantity: {invoiceDetails.lineItems.reduce((sum, item) => sum + item.quantity, 0)}
              </div>
              <div className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                ₹{invoiceDetails.lineItems.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                Points
              </div>
              <div className="text-3xl font-bold text-lime-600 dark:text-lime-400">
                {invoiceDetails.lineItems.reduce((sum, item) => sum + item.points, 0)}
              </div>
            </div>
          </div>

          {/* Point Summary */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Point Summary
            </h3>
            <table className="min-w-full">
              <thead className="bg-zinc-50 dark:bg-zinc-900">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Scheme Details
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-zinc-800">
                {invoiceDetails.pointSummary.map((summary, index) => (
                  <tr key={index}>
                    <td className="px-4 py-2 text-sm text-zinc-900 dark:text-zinc-100">
                      {summary.schemeDetails}
                    </td>
                    <td className="px-4 py-2 text-sm text-lime-600 dark:text-lime-400 font-semibold">
                      {summary.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button color="zinc" onClick={() => window.print()}>
            Download as PDF
          </Button>
          <Button color="dark/zinc" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
