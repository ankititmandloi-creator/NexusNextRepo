'use client'

import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Combobox, ComboboxOption } from '@/components/combobox'
import { availableProducts } from '../services/invoiceApi'

export default function AddProductModal({
  isOpen,
  productForm,
  onProductFormChange,
  onProductSelect,
  onClose,
  onAddProduct,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-3xl">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Add Product</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Select Product*
            </label>
            <Combobox
              value={productForm.selectedProduct}
              onChange={onProductSelect}
              options={availableProducts}
              displayValue={(product) => product?.name ?? ''}
              placeholder="Search and select product"
            >
              {(product) => (
                <ComboboxOption value={product}>
                  {product.name} ({product.code})
                </ComboboxOption>
              )}
            </Combobox>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Product Code*
              </label>
              <Input
                type="text"
                value={productForm.productCode}
                onChange={(e) => onProductFormChange({ ...productForm, productCode: e.target.value })}
                placeholder="Product Code"
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Product Name*
              </label>
              <Input
                type="text"
                value={productForm.productName}
                onChange={(e) => onProductFormChange({ ...productForm, productName: e.target.value })}
                placeholder="Product Name"
                disabled
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Quantity*
              </label>
              <Input
                type="number"
                min="1"
                value={productForm.quantity}
                onChange={(e) => {
                  const updatedForm = { ...productForm, quantity: e.target.value }
                  updatedForm.amount = Number(updatedForm.quantity) * Number(updatedForm.rate)
                  onProductFormChange(updatedForm)
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Rate*
              </label>
              <Input
                type="number"
                min="1"
                step="0.01"
                value={productForm.rate}
                onChange={(e) => {
                  const updatedForm = { ...productForm, rate: e.target.value }
                  updatedForm.amount = Number(updatedForm.quantity) * Number(updatedForm.rate)
                  onProductFormChange(updatedForm)
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Amount*
              </label>
              <Input
                type="number"
                value={productForm.amount}
                disabled
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button plain onClick={onClose}>
            Close
          </Button>
          <Button color="dark/zinc" onClick={onAddProduct}>
            Add Product
          </Button>
        </div>
      </div>
    </div>
  )
}
