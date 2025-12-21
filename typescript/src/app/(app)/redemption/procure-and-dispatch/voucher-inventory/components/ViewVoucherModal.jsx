// @ts-nocheck
import { Alert, AlertActions, AlertBody, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewVoucherModal({ isOpen, onClose, item }) {
  if (!item) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Voucher Details</AlertTitle>
      <AlertDescription>View the details of the selected voucher.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Product:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.product}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Code:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.code}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Purchase Date:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.purchaseDate}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Expiry Date:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.expiryDate}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Status:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{item.status}</span>
          </div>
          {item.referenceNumber && (
            <div className="flex gap-2">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Reference Number:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{item.referenceNumber}</span>
            </div>
          )}
          {item.uploadedBy && (
            <div className="flex gap-2">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">Uploaded By:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{item.uploadedBy}</span>
            </div>
          )}
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>
          Close
        </Button>
      </AlertActions>
    </Alert>
  )
}
