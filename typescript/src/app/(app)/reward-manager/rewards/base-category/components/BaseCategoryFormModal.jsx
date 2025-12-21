import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'

export default function BaseCategoryFormModal({
  isOpen,
  onClose,
  mode,
  primaryCategories,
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
      <AlertTitle>{isAddMode ? 'Add Base Category' : 'Edit Base Category'}</AlertTitle>
      <AlertDescription>
        {isAddMode ? 'Create a new base reward category.' : 'Update the base category information.'}
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Primary Category *
            </label>
            <select
              value={formData.primaryCategory}
              onChange={(e) => onFormChange('primaryCategory', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-950/10 dark:border-white/10 rounded-md bg-white dark:bg-zinc-900"
            >
              <option value="">Select Primary Category</option>
              {primaryCategories.map((primary) => (
                <option key={primary.id} value={primary.id}>
                  {primary.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Base Category Name *
            </label>
            <Input
              type="text"
              value={formData.baseCategoryName}
              onChange={(e) => onFormChange('baseCategoryName', e.target.value)}
              placeholder="Enter base category name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Image URL
            </label>
            <Input
              type="text"
              value={formData.baseCategoryImage}
              onChange={(e) => onFormChange('baseCategoryImage', e.target.value)}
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
