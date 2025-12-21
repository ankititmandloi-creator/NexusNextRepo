import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'

export default function ProductDeleteModal({ isOpen, onClose, product, onConfirm, isSubmitting }) {
  if (!isOpen || !product) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Delete Product</AlertTitle>
      <AlertDescription>
        Are you sure you want to delete "{product.name}"? This action cannot be undone.
      </AlertDescription>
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
