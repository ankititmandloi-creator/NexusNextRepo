// @ts-nocheck
import { Alert, AlertActions, AlertBody, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { customerTypes, statusOptions } from '../services/redemptionSettingService'

export default function AddRedemptionSettingModal({ isOpen, onClose, form, setForm, onAdd }) {
  return (
    <Alert open={isOpen} onClose={onClose} size="2xl">
      <AlertTitle>Add Redemption Setting</AlertTitle>
      <AlertDescription>Fill in the redemption setting details below</AlertDescription>

      <AlertBody>
        <div className="max-h-[60vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Redemption Title */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Redemption Title
              </label>
              <Input
                type="text"
                value={form.redemptionTitle}
                onChange={(e) => setForm({ ...form, redemptionTitle: e.target.value })}
                placeholder="Enter redemption title..."
              />
            </div>

            {/* Customer Type Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Customer Type
              </label>
              <select
                value={form.customerTypeId}
                onChange={(e) => setForm({ ...form, customerTypeId: e.target.value })}
                className="w-full px-3 py-2 border rounded-md bg-white dark:bg-zinc-800"
              >
                <option value="">Select Customer Type</option>
                {customerTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Window Start Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Window Start Date
              </label>
              <Input
                type="date"
                value={form.windowStartDate}
                onChange={(e) => setForm({ ...form, windowStartDate: e.target.value })}
              />
            </div>

            {/* Window End Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Window End Date
              </label>
              <Input
                type="date"
                value={form.windowEndDate}
                onChange={(e) => setForm({ ...form, windowEndDate: e.target.value })}
              />
            </div>

            {/* Minimum Block Point */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Minimum Block Point
              </label>
              <Input
                type="number"
                value={form.minimumBlockPoint}
                onChange={(e) => setForm({ ...form, minimumBlockPoint: e.target.value })}
                placeholder="Enter minimum block point..."
                min="0"
              />
            </div>

            {/* Max Redeem Percent */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Max Redeem Percent
              </label>
              <Input
                type="number"
                value={form.maxRedeemPercent}
                onChange={(e) => setForm({ ...form, maxRedeemPercent: e.target.value })}
                placeholder="Enter max redeem percent..."
                min="0"
                max="100"
              />
            </div>

            {/* Point Conversion */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Point Conversion
              </label>
              <Input
                type="number"
                value={form.pointConversion}
                onChange={(e) => setForm({ ...form, pointConversion: e.target.value })}
                placeholder="Enter point conversion..."
                min="0"
              />
            </div>

            {/* Reward Type */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Reward Type
              </label>
              <Input
                type="text"
                value={form.rewardType}
                onChange={(e) => setForm({ ...form, rewardType: e.target.value })}
                placeholder="Enter reward type..."
              />
            </div>

            {/* Calculation Start Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Calculation Start Date
              </label>
              <Input
                type="date"
                value={form.calculationStartDate}
                onChange={(e) => setForm({ ...form, calculationStartDate: e.target.value })}
              />
            </div>

            {/* Calculation End Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Calculation End Date
              </label>
              <Input
                type="date"
                value={form.calculationEndDate}
                onChange={(e) => setForm({ ...form, calculationEndDate: e.target.value })}
              />
            </div>

            {/* Status Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Status</label>
              <select
                value={form.statusId}
                onChange={(e) => setForm({ ...form, statusId: e.target.value })}
                className="w-full px-3 py-2 border rounded-md bg-white dark:bg-zinc-800"
              >
                <option value="">Select Status</option>
                {statusOptions.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </AlertBody>

      <AlertActions>
        <Button plain onClick={onClose}>
          Cancel
        </Button>
        <Button
          color="dark/zinc"
          onClick={onAdd}
          disabled={
            !form.redemptionTitle ||
            !form.customerTypeId ||
            !form.windowStartDate ||
            !form.windowEndDate ||
            !form.minimumBlockPoint ||
            !form.maxRedeemPercent ||
            !form.pointConversion ||
            !form.calculationStartDate ||
            !form.calculationEndDate ||
            !form.statusId
          }
        >
          Add Redemption Setting
        </Button>
      </AlertActions>
    </Alert>
  )
}
