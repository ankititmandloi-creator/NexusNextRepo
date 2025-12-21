// @ts-nocheck
import { Alert, AlertActions, AlertBody, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { PRODUCT_OPTIONS, STATUS_OPTIONS } from '../services/voucherInventoryService'

export default function AddVoucherModal({
  isOpen,
  onClose,
  product,
  setProduct,
  code,
  setCode,
  purchaseDate,
  setPurchaseDate,
  expiryDate,
  setExpiryDate,
  status,
  setStatus,
  referenceNumber,
  setReferenceNumber,
  uploadedBy,
  setUploadedBy,
  onAdd,
  isSubmitting,
}) {
  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Add Voucher</AlertTitle>
      <AlertDescription>Add a new voucher to the inventory.</AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Product *</label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-950/10 dark:border-white/10 rounded-md bg-white dark:bg-zinc-900"
              >
                <option value="">Select Product</option>
                {PRODUCT_OPTIONS.map((prod) => (
                  <option key={prod.id} value={prod.name}>
                    {prod.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Code *</label>
              <Input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter voucher code"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Purchase Date *
              </label>
              <Input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Expiry Date *
              </label>
              <Input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Status *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-950/10 dark:border-white/10 rounded-md bg-white dark:bg-zinc-900"
              >
                <option value="">Please select</option>
                {STATUS_OPTIONS.map((stat) => (
                  <option key={stat.id} value={stat.name}>
                    {stat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Reference Number
              </label>
              <Input
                type="text"
                value={referenceNumber}
                onChange={(e) => setReferenceNumber(e.target.value)}
                placeholder="Enter reference number"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Uploaded By</label>
            <Input
              type="text"
              value={uploadedBy}
              onChange={(e) => setUploadedBy(e.target.value)}
              placeholder="Enter uploader name"
            />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={onAdd} disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
