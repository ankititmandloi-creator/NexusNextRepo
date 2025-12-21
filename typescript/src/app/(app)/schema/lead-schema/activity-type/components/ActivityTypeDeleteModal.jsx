'use client'

import { Button } from '@/components/button'
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'

export default function ActivityTypeDeleteModal({ isOpen, onClose, activity, onConfirm }) {
  if (!isOpen || !activity) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Delete Activity Type</AlertTitle>
      <AlertDescription>
        Are you sure you want to delete{' '}
        <strong className="text-zinc-900 dark:text-white">
          {activity.activityType}
        </strong>
        ? This action cannot be undone.
      </AlertDescription>

      <AlertActions>
        <Button plain onClick={onClose}>
          Cancel
        </Button>
        <Button color="red" onClick={onConfirm}>
          Yes, Delete
        </Button>
      </AlertActions>
    </Alert>
  )
}
