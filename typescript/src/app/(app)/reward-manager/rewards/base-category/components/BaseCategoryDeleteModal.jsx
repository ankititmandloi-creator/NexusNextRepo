import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'
import { Button } from '@/components/button'

export default function BaseCategoryDeleteModal({ isOpen, onClose, baseCategory, onConfirm, isSubmitting }) {
  if (!isOpen || !baseCategory) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Delete Base Category</AlertTitle>
      <AlertDescription>
        Are you sure you want to delete "{baseCategory.name}"? This action cannot be undone.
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
