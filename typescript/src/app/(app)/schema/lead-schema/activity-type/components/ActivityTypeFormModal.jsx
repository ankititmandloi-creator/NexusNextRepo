'use client'

import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'

export default function ActivityTypeFormModal({
  isOpen,
  onClose,
  mode,
  formData,
  onFormChange,
  onSubmit,
  selectedActivity,
}) {
  if (!isOpen) return null

  const getTitle = () => {
    if (mode === 'add') return 'Add Activity Type'
    if (mode === 'edit') return 'Edit Activity Type'
    return ''
  }

  const getDescription = () => {
    if (mode === 'add') return 'Create a new activity type for lead management'
    if (mode === 'edit') return `Update the details for ${selectedActivity?.activityType}`
    return ''
  }

  const getButtonText = () => {
    if (mode === 'add') return 'Add Activity Type'
    if (mode === 'edit') return 'Save Changes'
    return ''
  }

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>{getTitle()}</AlertTitle>
      <AlertDescription>{getDescription()}</AlertDescription>

      <div className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Activity Type*
          </label>
          <Input
            type="text"
            value={formData.activityType}
            onChange={(e) => onFormChange({ ...formData, activityType: e.target.value })}
            placeholder="Enter activity type"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Status*
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="Active"
                checked={formData.status === 'Active'}
                onChange={(e) => onFormChange({ ...formData, status: e.target.value })}
                className="w-4 h-4 text-zinc-900 border-zinc-300 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:ring-zinc-600"
              />
              <span className="text-sm text-zinc-900 dark:text-zinc-100">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="Inactive"
                checked={formData.status === 'Inactive'}
                onChange={(e) => onFormChange({ ...formData, status: e.target.value })}
                className="w-4 h-4 text-zinc-900 border-zinc-300 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:ring-zinc-600"
              />
              <span className="text-sm text-zinc-900 dark:text-zinc-100">Inactive</span>
            </label>
          </div>
        </div>
      </div>

      <AlertActions>
        <Button plain onClick={onClose}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={onSubmit}>
          {getButtonText()}
        </Button>
      </AlertActions>
    </Alert>
  )
}
