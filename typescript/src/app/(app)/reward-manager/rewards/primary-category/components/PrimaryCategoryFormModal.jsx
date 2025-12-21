import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'

export default function PrimaryCategoryFormModal({
  isOpen,
  onClose,
  mode,
  formData,
  onFormChange,
  onSubmit,
  isSubmitting,
}) {
  const isAddMode = mode === 'add'
  const isEditMode = mode === 'edit'

  if (!isOpen || (!isAddMode && !isEditMode)) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>{isAddMode ? 'Add Primary Category' : 'Edit Primary Category'}</AlertTitle>
      <AlertDescription>
        {isAddMode ? 'Create a new primary reward category.' : 'Update the primary category information.'}
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Primary Category Name *
            </label>
            <Input
              type="text"
              value={formData.categoryName}
              onChange={(e) => onFormChange('categoryName', e.target.value)}
              placeholder="Enter category name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Image URL
            </label>
            <Input
              type="text"
              value={formData.categoryImage}
              onChange={(e) => onFormChange('categoryImage', e.target.value)}
              placeholder="Enter image URL"
            />
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? (isAddMode ? 'Adding...' : 'Saving...') : (isAddMode ? 'Add' : 'Save')}
        </Button>
      </AlertActions>
    </Alert>
  )
}
