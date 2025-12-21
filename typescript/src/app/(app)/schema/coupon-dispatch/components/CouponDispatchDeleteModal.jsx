'use client'

import { DeleteAlert } from '@/app/(app)/basic-master/address-master/common/components/Alert.jsx'

export default function CouponDispatchDeleteModal({ isOpen, onClose, dispatch, onConfirm }) {
  if (!dispatch) return null

  return (
    <DeleteAlert
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Coupon Dispatch?"
      message={`Do you really want to delete the coupon dispatch "${dispatch.invoiceNumber}"?`}
      onConfirm={onConfirm}
    />
  )
}
