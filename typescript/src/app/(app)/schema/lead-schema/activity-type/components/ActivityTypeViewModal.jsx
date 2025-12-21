'use client'

import { Button } from '@/components/button'
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'

export default function ActivityTypeViewModal({ isOpen, onClose, activity }) {
  if (!isOpen || !activity) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>View Activity Type</AlertTitle>
      <AlertDescription>Activity type details</AlertDescription>

      <div className="mt-4 space-y-3">
        <div>
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">ID</div>
          <div className="text-sm text-zinc-900 dark:text-zinc-100">{activity.id}</div>
        </div>
        <div>
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
            Activity Type
          </div>
          <div className="text-sm text-zinc-900 dark:text-zinc-100">
            {activity.activityType}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Status</div>
          <span
            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${
              activity.status === 'Active'
                ? 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                : 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400'
            }`}
          >
            {activity.status}
          </span>
        </div>
      </div>

      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>
          Close
        </Button>
      </AlertActions>
    </Alert>
  )
}
