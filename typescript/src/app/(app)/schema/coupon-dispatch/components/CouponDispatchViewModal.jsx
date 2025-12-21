'use client'

import { ViewAlert } from '@/app/(app)/basic-master/address-master/common/components/Alert.jsx'

export default function CouponDispatchViewModal({ isOpen, onClose, dispatch }) {
  if (!dispatch) return null

  return (
    <ViewAlert
      isOpen={isOpen}
      onClose={onClose}
      title="Coupon Dispatch Details"
      message="View the details of the selected coupon dispatch"
      fields={{
        ID: dispatch.id,
        'Invoice Number': dispatch.invoiceNumber,
        'Invoice Date': dispatch.invoiceDate,
        'Dispatch To': dispatch.dispatchTo,
        'Shipment Number': dispatch.shipmentNumber,
        'Shipment Remark': dispatch.shipmentRemark || 'N/A',
        'Shipment Date': dispatch.shipmentDate,
        Status: dispatch.status,
      }}
    />
  )
}
