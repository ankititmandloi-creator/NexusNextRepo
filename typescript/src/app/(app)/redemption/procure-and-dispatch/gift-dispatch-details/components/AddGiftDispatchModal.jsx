import { Button } from '@/components/button'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Input } from '@/components/input'
import { DISPATCH_STATUS_OPTIONS } from '../services/giftDispatchApi'

export default function AddGiftDispatchModal({
  isOpen,
  onClose,
  redemptionHeader,
  setRedemptionHeader,
  redemptionDetail,
  setRedemptionDetail,
  address,
  setAddress,
  consignmentReference,
  setConsignmentReference,
  docket,
  setDocket,
  shippingDate,
  setShippingDate,
  deliveryDate,
  setDeliveryDate,
  status,
  setStatus,
  deliveryProof,
  setDeliveryProof,
  onAdd,
}) {
  return (
    <Alert open={isOpen} onClose={onClose} size="3xl">
      <AlertTitle>Add Gift Dispatch</AlertTitle>
      <AlertDescription>
        Fill in the details below to add a new gift dispatch record.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Redemption Header *
              </label>
              <Input
                value={redemptionHeader}
                onChange={(e) => setRedemptionHeader(e.target.value)}
                placeholder="Enter redemption header"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Redemption Detail *
              </label>
              <Input
                value={redemptionDetail}
                onChange={(e) => setRedemptionDetail(e.target.value)}
                placeholder="Enter product description"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
              Address *
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter delivery address"
              rows={2}
              className="block w-full rounded-lg border border-zinc-950/10 bg-white px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-500 focus:border-zinc-950/20 focus:outline-none focus:ring-2 focus:ring-zinc-950/5 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-white/20 dark:focus:ring-white/10"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Consignment Reference *
              </label>
              <Input
                value={consignmentReference}
                onChange={(e) => setConsignmentReference(e.target.value)}
                placeholder="Enter consignment reference"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Docket *
              </label>
              <Input
                value={docket}
                onChange={(e) => setDocket(e.target.value)}
                placeholder="Enter docket number"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Shipping Date *
              </label>
              <Input
                type="date"
                value={shippingDate}
                onChange={(e) => setShippingDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Delivery Date
              </label>
              <Input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
                Status *
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="block w-full rounded-lg border border-zinc-950/10 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-zinc-950/20 focus:outline-none focus:ring-2 focus:ring-zinc-950/5 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-white/20 dark:focus:ring-white/10"
              >
                {DISPATCH_STATUS_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-950 dark:text-white mb-1">
              Delivery Proof
            </label>
            <Input
              value={deliveryProof}
              onChange={(e) => setDeliveryProof(e.target.value)}
              placeholder="Enter delivery proof document name"
            />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="zinc" onClick={onClose}>
          Cancel
        </Button>
        <Button
          onClick={onAdd}
          disabled={
            !redemptionHeader ||
            !redemptionDetail ||
            !address ||
            !consignmentReference ||
            !docket ||
            !shippingDate
          }
        >
          Add Dispatch
        </Button>
      </AlertActions>
    </Alert>
  )
}
