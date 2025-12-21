import { Button } from '@/components/button'
import { Alert, AlertTitle, AlertDescription, AlertActions } from '@/components/alert'

export default function DeleteGiftDispatchModal({ isOpen, onClose, dispatch, onConfirm }) {
  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Delete Dispatch</AlertTitle>
      <AlertDescription>
        Are you sure you want to delete dispatch <strong>{dispatch?.id}</strong>? This action cannot be undone.
      </AlertDescription>
      <AlertActions>
        <Button color="zinc" onClick={onClose}>
          Cancel
        </Button>
        <Button color="red" onClick={onConfirm}>
          Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}
