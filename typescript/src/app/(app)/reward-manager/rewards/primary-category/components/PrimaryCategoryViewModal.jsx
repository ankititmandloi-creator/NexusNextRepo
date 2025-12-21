import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function PrimaryCategoryViewModal({ isOpen, onClose, category }) {
  if (!isOpen || !category) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Primary Category Details</AlertTitle>
      <AlertDescription>View the details of the selected primary category.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{category.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Category Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{category.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Slug:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{category.slug}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Image URL:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{category.image}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Base Categories:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{category.baseCategories.length} categories</span>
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
