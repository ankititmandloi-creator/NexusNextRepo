import { Button } from '@/components/button'
import { Alert, AlertTitle, AlertBody, AlertActions } from '@/components/alert'

export default function ViewGiftDispatchModal({ isOpen, onClose, dispatch }) {
  if (!dispatch) return null

  return (
    <Alert open={isOpen} onClose={onClose} size="2xl">
      <AlertTitle>Dispatch Details</AlertTitle>
      <AlertBody>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Dispatch ID
              </label>
              <p className="mt-1 text-sm text-zinc-950 dark:text-white">
                {dispatch.id}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Status
              </label>
              <p className="mt-1">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                    dispatch.status === 'Delivered'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      : dispatch.status === 'In Transit'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                      : dispatch.status === 'Processing'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                  }`}
                >
                  {dispatch.status}
                </span>
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Redemption Header
            </label>
            <p className="mt-1 text-sm text-zinc-950 dark:text-white">
              {dispatch.redemptionHeader}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Redemption Detail
            </label>
            <p className="mt-1 text-sm text-zinc-950 dark:text-white">
              {dispatch.redemptionDetail}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Delivery Address
            </label>
            <p className="mt-1 text-sm text-zinc-950 dark:text-white">
              {dispatch.address || 'N/A'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Consignment Reference
              </label>
              <p className="mt-1 text-sm text-zinc-950 dark:text-white">
                {dispatch.consignmentReference}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Docket Number
              </label>
              <p className="mt-1 text-sm text-zinc-950 dark:text-white">
                {dispatch.docket}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Shipping Date
              </label>
              <p className="mt-1 text-sm text-zinc-950 dark:text-white">
                {dispatch.shippingDate}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
                Delivery Date
              </label>
              <p className="mt-1 text-sm text-zinc-950 dark:text-white">
                {dispatch.deliveryDate || 'Not Delivered'}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Delivery Proof
            </label>
            <p className="mt-1 text-sm text-zinc-950 dark:text-white">
              {dispatch.deliveryProof || 'Not Available'}
            </p>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button onClick={onClose}>
          Close
        </Button>
      </AlertActions>
    </Alert>
  )
}
