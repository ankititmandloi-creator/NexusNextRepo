'use client'

import { Button } from '@/components/button'
import { Select } from '@/components/select'
import { Input } from '@/components/input'
import { Combobox, ComboboxOption } from '@/components/combobox'
import { PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { statusOptions, availableBuyersSellers } from '../services/invoiceApi'

export default function AddInvoiceModal({
  isOpen,
  onClose,
  addForm,
  onFormChange,
  onAddProductClick,
  onRemoveLineItem,
  onSubmit,
}) {
  if (!isOpen) return null

  const calculateTotals = () => {
    const qtyTotal = addForm.lineItems.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = addForm.lineItems.reduce((sum, item) => sum + item.amount, 0)
    return { qtyTotal, subtotal, total: subtotal }
  }

  const totals = calculateTotals()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Add Invoice</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Seller and Buyer Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Invoice Seller*
              </label>
              <Combobox
                value={addForm.invoiceSeller}
                onChange={(seller) => onFormChange({ ...addForm, invoiceSeller: seller })}
                options={availableBuyersSellers.filter((bs) => bs.type === 'Seller')}
                displayValue={(seller) => seller?.name ?? ''}
                placeholder="Search and select seller"
              >
                {(seller) => (
                  <ComboboxOption value={seller}>
                    {seller.name} ({seller.code})
                  </ComboboxOption>
                )}
              </Combobox>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Invoice Buyer*
              </label>
              <Combobox
                value={addForm.invoiceBuyer}
                onChange={(buyer) => onFormChange({ ...addForm, invoiceBuyer: buyer })}
                options={availableBuyersSellers.filter((bs) => bs.type === 'Buyer')}
                displayValue={(buyer) => buyer?.name ?? ''}
                placeholder="Search and select buyer"
              >
                {(buyer) => (
                  <ComboboxOption value={buyer}>
                    {buyer.name} ({buyer.code})
                  </ComboboxOption>
                )}
              </Combobox>
            </div>
          </div>

          {/* Invoice Date, Number, and Status */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Invoice Date*
              </label>
              <Input
                type="date"
                value={addForm.invoiceDate}
                onChange={(e) => onFormChange({ ...addForm, invoiceDate: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Invoice Number*
              </label>
              <Input
                type="text"
                value={addForm.invoiceNumber}
                onChange={(e) => onFormChange({ ...addForm, invoiceNumber: e.target.value })}
                placeholder="Invoice Number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Invoice Status*
              </label>
              <Select
                value={addForm.invoiceStatus}
                onChange={(e) => onFormChange({ ...addForm, invoiceStatus: e.target.value })}
              >
                {statusOptions.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Products
              </label>
              <Button color="dark/zinc" onClick={onAddProductClick}>
                <PlusIcon />
                Add Product
              </Button>
            </div>

            <div className="border border-zinc-950/10 dark:border-white/10 rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className="bg-zinc-50 dark:bg-zinc-900">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Sr no.
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Product Code
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Product Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Qty
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Rate
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-700">
                  {addForm.lineItems.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-4 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                        No products added. Click "Add Product" to add items.
                      </td>
                    </tr>
                  ) : (
                    addForm.lineItems.map((item, index) => (
                      <tr key={item.id}>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {item.productCode}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {item.productName}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {item.quantity}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          ₹{item.rate.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          ₹{item.amount.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            plain
                            onClick={() => onRemoveLineItem(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Supporting Attachment */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Supporting Attachment:
            </label>
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-8 text-center">
              <Input
                type="file"
                onChange={(e) => onFormChange({ ...addForm, attachment: e.target.files[0] })}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer text-sm text-zinc-600 dark:text-zinc-400"
              >
                Drop files here to upload
              </label>
              {addForm.attachment && (
                <p className="mt-2 text-sm text-zinc-900 dark:text-zinc-100">
                  {addForm.attachment.name}
                </p>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-zinc-50 dark:bg-zinc-900 p-4 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">Qty Total:</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{totals.qtyTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">Subtotal:</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  ₹{totals.subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">Tax:</span>
                <span className="text-zinc-600 dark:text-zinc-400">Inclusive In Prices</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-200 dark:border-zinc-700">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total:</span>
                <span className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
                  ₹{totals.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button plain onClick={onClose}>
            Cancel
          </Button>
          <Button color="dark/zinc" onClick={onSubmit}>
            Add Invoice
          </Button>
        </div>
      </div>
    </div>
  )
}
