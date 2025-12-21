'use client'

import { Button } from '@/components/button'
import { Select } from '@/components/select'
import { Input } from '@/components/input'
import { Combobox, ComboboxOption } from '@/components/combobox'
import { Textarea } from '@/components/textarea'
import { orderStatusOptions, flagOptions, availableSellers, availableBuyers } from '../services/orderApi'

export default function AddOrderModal({ isOpen, onClose, addForm, onFormChange, onSubmit }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm overflow-hidden">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Add Order</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Seller and Buyer Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Seller <span className="text-red-500">*</span>
                </label>
                <Combobox
                  value={addForm.orderSeller}
                  onChange={(seller) => onFormChange({ ...addForm, orderSeller: seller })}
                  displayValue={(seller) => seller?.name || ''}
                >
                  {availableSellers.map((seller) => (
                    <ComboboxOption key={seller.id} value={seller}>
                      {seller.name} ({seller.code})
                    </ComboboxOption>
                  ))}
                </Combobox>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Seller Customer Code
                </label>
                <Input
                  value={addForm.sellerCustomerCode}
                  onChange={(e) =>
                    onFormChange({ ...addForm, sellerCustomerCode: e.target.value })
                  }
                  placeholder="Enter seller customer code"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Buyer <span className="text-red-500">*</span>
                </label>
                <Combobox
                  value={addForm.orderBuyer}
                  onChange={(buyer) => onFormChange({ ...addForm, orderBuyer: buyer })}
                  displayValue={(buyer) => buyer?.name || ''}
                >
                  {availableBuyers.map((buyer) => (
                    <ComboboxOption key={buyer.id} value={buyer}>
                      {buyer.name} ({buyer.code})
                    </ComboboxOption>
                  ))}
                </Combobox>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Buyer Customer Code
                </label>
                <Input
                  value={addForm.buyerCustomerCode}
                  onChange={(e) =>
                    onFormChange({ ...addForm, buyerCustomerCode: e.target.value })
                  }
                  placeholder="Enter buyer customer code"
                />
              </div>
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Date <span className="text-red-500">*</span>
                </label>
                <Input
                  type="date"
                  value={addForm.orderDate}
                  onChange={(e) => onFormChange({ ...addForm, orderDate: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Number <span className="text-red-500">*</span>
                </label>
                <Input
                  value={addForm.orderNumber}
                  onChange={(e) => onFormChange({ ...addForm, orderNumber: e.target.value })}
                  placeholder="Enter order number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Status
                </label>
                <Select
                  value={addForm.orderStatus}
                  onChange={(e) => onFormChange({ ...addForm, orderStatus: e.target.value })}
                >
                  {orderStatusOptions.map((status) => (
                    <option key={status.id} value={status.id}>
                      {status.name}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Quantity
                </label>
                <Input
                  type="number"
                  value={addForm.orderQuantity}
                  onChange={(e) => onFormChange({ ...addForm, orderQuantity: e.target.value })}
                  placeholder="Enter quantity"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Order Value
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={addForm.orderValue}
                  onChange={(e) => onFormChange({ ...addForm, orderValue: e.target.value })}
                  placeholder="Enter order value"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Delivery Date
                </label>
                <Input
                  type="date"
                  value={addForm.deliveryDate}
                  onChange={(e) => onFormChange({ ...addForm, deliveryDate: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  SAP Sale Order Number
                </label>
                <Input
                  value={addForm.sapSaleOrderNumber}
                  onChange={(e) =>
                    onFormChange({ ...addForm, sapSaleOrderNumber: e.target.value })
                  }
                  placeholder="Enter SAP sale order number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  SAP Order Date
                </label>
                <Input
                  type="date"
                  value={addForm.sapOrderDate}
                  onChange={(e) => onFormChange({ ...addForm, sapOrderDate: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Flag
                </label>
                <Select
                  value={addForm.flag}
                  onChange={(e) => onFormChange({ ...addForm, flag: e.target.value })}
                >
                  {flagOptions.map((flag) => (
                    <option key={flag.id} value={flag.id}>
                      {flag.name}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            {/* Additional Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Attach Image
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    onFormChange({ ...addForm, attachImage: e.target.files?.[0] || null })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                  Shipping Different Address
                </label>
                <Input
                  value={addForm.shippingDifferentAddress}
                  onChange={(e) =>
                    onFormChange({ ...addForm, shippingDifferentAddress: e.target.value })
                  }
                  placeholder="Enter shipping address if different"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-900 dark:text-white mb-2">
                Remark
              </label>
              <Textarea
                value={addForm.remark}
                onChange={(e) => onFormChange({ ...addForm, remark: e.target.value })}
                placeholder="Enter remarks"
                rows={3}
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button color="white" onClick={onClose}>
            Cancel
          </Button>
          <Button color="dark/zinc" onClick={onSubmit}>
            Add Order
          </Button>
        </div>
      </div>
    </div>
  )
}
