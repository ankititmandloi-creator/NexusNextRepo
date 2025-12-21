'use client'

import { EditAlert } from '@/app/(app)/basic-master/address-master/common/components/Alert.jsx'

export default function CouponDispatchEditModal({ isOpen, onClose, dispatch, onSave }) {
  if (!dispatch) return null

  return (
    <EditAlert
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Coupon Dispatch"
      message="Update the coupon dispatch details"
      fields={{
        invoiceNumber: dispatch.invoiceNumber,
        dispatchTo: dispatch.dispatchTo,
        shipmentRemark: dispatch.shipmentRemark,
      }}
      onSave={onSave}
    />
  )
}
