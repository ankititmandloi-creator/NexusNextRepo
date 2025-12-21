import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'

export default function AddRoleAlert({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setTitle('')
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!title.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onAdd({ title })
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Add Role</AlertTitle>
      <AlertDescription>Fill in the details to create a new role.</AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="newTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <Input
              id="newTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter role title"
              autoFocus
            />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleAdd} disabled={!title.trim() || isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
