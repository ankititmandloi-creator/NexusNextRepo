import { useState } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function DeleteTicketAlert({ isOpen, onClose, ticket, onConfirm }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!ticket) return

    setIsDeleting(true)
    setTimeout(() => {
      onConfirm(ticket.id)
      setIsDeleting(false)
      onClose()
    }, 300)
  }

  if (!ticket) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Are you sure you want to delete this ticket?</AlertTitle>
      <AlertDescription>
        You are about to delete ticket <strong className="text-zinc-900 dark:text-white">{ticket.ticketId}</strong> - {ticket.subject}. 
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
