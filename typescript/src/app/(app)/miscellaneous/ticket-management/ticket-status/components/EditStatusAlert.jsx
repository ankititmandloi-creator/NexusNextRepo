import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'

export default function EditStatusAlert({ isOpen, onClose, status, onSave }) {
  const [editedName, setEditedName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (status && isOpen) {
      setEditedName(status.name)
    }
  }, [status, isOpen])

  const handleSave = async () => {
    if (!status || !editedName.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onSave(status.id, editedName.trim())
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    setEditedName('')
    onClose()
  }

  if (!status) return null

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Edit Ticket Status</AlertTitle>
      <AlertDescription>
        Update the ticket status name below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-2">
          <label htmlFor="editStatusName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Status Name
          </label>
          <Input
            id="editStatusName"
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Enter status name"
            autoFocus
          />
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleSave} disabled={!editedName.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
