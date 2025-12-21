// @ts-nocheck
import { Alert, AlertActions, AlertBody, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import {
  requestRewardTypes,
  customerTypes,
  tdsApplicableOptions,
  requestStatusOptions,
} from '../services/singleBulkPayoutService'

export default function AddSingleBulkPayoutModal({ isOpen, onClose, form, setForm, onAdd }) {
  return (
    <Alert open={isOpen} onClose={onClose} size="2xl">
      <AlertTitle>Add Single / Bulk Payout</AlertTitle>
      <AlertDescription>Fill in the payout details below</AlertDescription>

      <AlertBody>
        <div className="max-h-[60vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Customer with Search */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Customer</label>
              <Input
                type="text"
                value={form.customer}
                onChange={(e) => setForm({ ...form, customer: e.target.value })}
                placeholder="Search customer..."
              />
            </div>

            {/* Request Reward Type Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Request Reward Type
              </label>
              <select
                value={form.requestRewardTypeId}
                onChange={(e) => setForm({ ...form, requestRewardTypeId: e.target.value })}
                className="w-full px-3 py-2 border rounded-md bg-white dark:bg-zinc-800"
              >
                <option value="">Select Reward Type</option>
                {requestRewardTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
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

            {/* Payout Start Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Payout Start Date
              </label>
              <Input
                type="date"
                value={form.payoutStartDate}
                onChange={(e) => setForm({ ...form, payoutStartDate: e.target.value })}
              />
            </div>

            {/* Payout End Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Payout End Date
              </label>
              <Input
                type="date"
                value={form.payoutEndDate}
                onChange={(e) => setForm({ ...form, payoutEndDate: e.target.value })}
              />
            </div>

            {/* Is TDS Applicable Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Is TDS Applicable?
              </label>
              <select
                value={form.isTDSApplicableId}
                onChange={(e) => setForm({ ...form, isTDSApplicableId: e.target.value })}
                className="w-full px-3 py-2 border rounded-md bg-white dark:bg-zinc-800"
              >
                <option value="">Select Option</option>
                {tdsApplicableOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Request Created By */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Request Created By
              </label>
              <Input
                type="text"
                value={form.requestCreatedBy}
                onChange={(e) => setForm({ ...form, requestCreatedBy: e.target.value })}
                placeholder="Enter creator name..."
              />
            </div>

            {/* Request Status Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Request Status
              </label>
              <select
                value={form.requestStatusId}
                onChange={(e) => setForm({ ...form, requestStatusId: e.target.value })}
                className="w-full px-3 py-2 border rounded-md bg-white dark:bg-zinc-800"
              >
                <option value="">Select Status</option>
                {requestStatusOptions.map((status) => (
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
            !form.customer ||
            !form.requestRewardTypeId ||
            !form.customerTypeId ||
            !form.payoutStartDate ||
            !form.payoutEndDate ||
            !form.isTDSApplicableId ||
            !form.requestCreatedBy ||
            !form.requestStatusId
          }
        >
          Add Payout
        </Button>
      </AlertActions>
    </Alert>
  )
}
