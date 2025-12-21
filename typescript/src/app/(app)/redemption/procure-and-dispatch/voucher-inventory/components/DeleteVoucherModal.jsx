// @ts-nocheck
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'

export default function DeleteVoucherModal({ isOpen, onClose, onConfirm, isSubmitting }) {
  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Delete Voucher</AlertTitle>
      <AlertDescription>Are you sure you want to delete this voucher? This action cannot be undone.</AlertDescription>
      <AlertActions>
        <Button plain onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="red" onClick={onConfirm} disabled={isSubmitting}>
          {isSubmitting ? 'Deleting...' : 'Yes, Delete'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
