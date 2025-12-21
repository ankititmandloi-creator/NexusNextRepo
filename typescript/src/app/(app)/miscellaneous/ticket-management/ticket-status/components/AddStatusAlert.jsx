import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'

export default function AddStatusAlert({ isOpen, onClose, onAdd }) {
  const [newStatusName, setNewStatusName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setNewStatusName('')
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!newStatusName.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onAdd(newStatusName.trim())
      setIsSubmitting(false)
      setNewStatusName('')
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    setNewStatusName('')
    onClose()
  }

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Add New Ticket Status</AlertTitle>
      <AlertDescription>
        Enter the name of the new ticket status below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-2">
          <label htmlFor="newStatusName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Status Name
          </label>
          <Input
            id="newStatusName"
            type="text"
            value={newStatusName}
            onChange={(e) => setNewStatusName(e.target.value)}
            placeholder="Enter status name"
            autoFocus
          />
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleAdd} disabled={!newStatusName.trim() || isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
