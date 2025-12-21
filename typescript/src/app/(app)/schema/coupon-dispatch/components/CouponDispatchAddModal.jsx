'use client'

import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { statusOptions } from '../services/couponDispatchApi'

export default function CouponDispatchAddModal({ isOpen, onClose, form, onFormChange, onSubmit }) {
  return (
    <Alert open={isOpen} onClose={onClose} size="2xl">
      <AlertTitle>Add Coupon Dispatch</AlertTitle>
      <AlertDescription>Fill in the coupon dispatch details below</AlertDescription>

      <AlertBody>
        <div className="max-h-[60vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Invoice Number */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Invoice Number
              </label>
              <Input
                type="text"
                value={form.invoiceNumber}
                onChange={(e) => onFormChange({ ...form, invoiceNumber: e.target.value })}
                placeholder="Enter invoice number..."
              />
            </div>

            {/* Invoice Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Invoice Date
              </label>
              <Input
                type="date"
                value={form.invoiceDate}
                onChange={(e) => onFormChange({ ...form, invoiceDate: e.target.value })}
              />
            </div>

            {/* Dispatch To */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Dispatch To
              </label>
              <Input
                type="text"
                value={form.dispatchTo}
                onChange={(e) => onFormChange({ ...form, dispatchTo: e.target.value })}
                placeholder="Enter dispatch to..."
              />
            </div>

            {/* Shipment Number */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Shipment Number
              </label>
              <Input
                type="text"
                value={form.shipmentNumber}
                onChange={(e) => onFormChange({ ...form, shipmentNumber: e.target.value })}
                placeholder="Enter shipment number..."
              />
            </div>

            {/* Shipment Date */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Shipment Date
              </label>
              <Input
                type="date"
                value={form.shipmentDate}
                onChange={(e) => onFormChange({ ...form, shipmentDate: e.target.value })}
              />
            </div>

            {/* Status Dropdown */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Status</label>
              <select
                value={form.statusId}
                onChange={(e) => onFormChange({ ...form, statusId: e.target.value })}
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

            {/* Shipment Remark - Full Width */}
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Shipment Remark
              </label>
              <Input
                type="text"
                value={form.shipmentRemark}
                onChange={(e) => onFormChange({ ...form, shipmentRemark: e.target.value })}
                placeholder="Enter shipment remark..."
              />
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
          onClick={onSubmit}
          disabled={
            !form.invoiceNumber ||
            !form.invoiceDate ||
            !form.dispatchTo ||
            !form.shipmentNumber ||
            !form.shipmentDate ||
            !form.statusId
          }
        >
          Add Coupon Dispatch
        </Button>
      </AlertActions>
    </Alert>
  )
}
