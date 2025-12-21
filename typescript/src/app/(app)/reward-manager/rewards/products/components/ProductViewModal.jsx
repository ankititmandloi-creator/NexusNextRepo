import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function ProductViewModal({ isOpen, onClose, product }) {
  if (!isOpen || !product) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Product Details</AlertTitle>
      <AlertDescription>View the details of the selected product.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Base Category:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.baseCategory}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Code:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.code}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">HSN:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.hsn}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Base Price:</span>
            <span className="text-zinc-600 dark:text-zinc-400">₹{product.basePrice}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">List Price:</span>
            <span className="text-zinc-600 dark:text-zinc-400">₹{product.listPrice}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">MRP:</span>
            <span className="text-zinc-600 dark:text-zinc-400">₹{product.mrp}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Tax:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.tax}%</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Points:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.points}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Details:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.details}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Image URL:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.image}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Reward Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{product.rewardType}</span>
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
