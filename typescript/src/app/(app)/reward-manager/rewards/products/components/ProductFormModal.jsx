import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Textarea } from '@/components/textarea'

export default function ProductFormModal({
  isOpen,
  onClose,
  mode,
  baseCategoryOptions,
  rewardTypeOptions,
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
      <AlertTitle>{isAddMode ? 'Add Product' : 'Edit Product'}</AlertTitle>
      <AlertDescription>
        {isAddMode ? 'Create a new reward product.' : 'Update the product information.'}
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Base Category *
            </label>
            <select
              value={formData.baseCategory}
              onChange={(e) => onFormChange('baseCategory', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-950/10 dark:border-white/10 rounded-md bg-white dark:bg-zinc-900"
            >
              <option value="">Select Base Category</option>
              {baseCategoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Name *
            </label>
            <Input
              type="text"
              value={formData.productName}
              onChange={(e) => onFormChange('productName', e.target.value)}
              placeholder="Enter product name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Code
              </label>
              <Input
                type="text"
                value={formData.code}
                onChange={(e) => onFormChange('code', e.target.value)}
                placeholder="Product code"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                HSN
              </label>
              <Input
                type="text"
                value={formData.hsn}
                onChange={(e) => onFormChange('hsn', e.target.value)}
                placeholder="HSN code"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Base Price
              </label>
              <Input
                type="number"
                value={formData.basePrice}
                onChange={(e) => onFormChange('basePrice', e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                List Price
              </label>
              <Input
                type="number"
                value={formData.listPrice}
                onChange={(e) => onFormChange('listPrice', e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                MRP
              </label>
              <Input
                type="number"
                value={formData.mrp}
                onChange={(e) => onFormChange('mrp', e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Tax (%)
              </label>
              <Input
                type="number"
                value={formData.tax}
                onChange={(e) => onFormChange('tax', e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Points
              </label>
              <Input
                type="number"
                value={formData.points}
                onChange={(e) => onFormChange('points', e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Details
            </label>
            <Textarea
              value={formData.details}
              onChange={(e) => onFormChange('details', e.target.value)}
              placeholder="Enter product details"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Image URL
            </label>
            <Input
              type="text"
              value={formData.image}
              onChange={(e) => onFormChange('image', e.target.value)}
              placeholder="Enter image URL"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Reward Type *
            </label>
            <select
              value={formData.rewardType}
              onChange={(e) => onFormChange('rewardType', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-950/10 dark:border-white/10 rounded-md bg-white dark:bg-zinc-900"
            >
              <option value="">Select Reward Type</option>
              {rewardTypeOptions.map((type) => (
                <option key={type.id} value={type.name}>
                  {type.name}
                </option>
              ))}
            </select>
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
