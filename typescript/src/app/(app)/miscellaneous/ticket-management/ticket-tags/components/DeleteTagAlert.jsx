import { useState } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function DeleteTagAlert({ isOpen, onClose, tag, onConfirm }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!tag) return

    setIsDeleting(true)
    setTimeout(() => {
      onConfirm(tag.id)
      setIsDeleting(false)
      onClose()
    }, 300)
  }

  if (!tag) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Are you sure you want to delete this ticket tag?</AlertTitle>
      <AlertDescription>
        You are about to delete <strong className="text-zinc-900 dark:text-white">{tag.name}</strong>. 
        This action cannot be undone.
      </AlertDescription>
      <AlertActions>
        <Button plain onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button color="red" onClick={handleDelete} disabled={isDeleting}>
          {isDeleting ? 'Deleting...' : 'Yes, Delete'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
