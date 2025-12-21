import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function BaseCategoryViewModal({ isOpen, onClose, baseCategory }) {
  if (!isOpen || !baseCategory) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Base Category Details</AlertTitle>
      <AlertDescription>View the details of the selected base category.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Primary Category:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.primaryCategoryName}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Base Category Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Slug:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.slug}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Image URL:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.image}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Products:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{baseCategory.products.length} products</span>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>
          Close
        </Button>
      </AlertActions>
    </Alert>
  )
}
