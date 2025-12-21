import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewTagAlert({ isOpen, onClose, tag }) {
  if (!tag) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Ticket Tag Details</AlertTitle>
      <AlertDescription>
        View the details of the selected ticket tag below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.type}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">User Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.userType}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Customer Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.customerType}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Assigned To:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tag.assignTo}</span>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>Close</Button>
      </AlertActions>
    </Alert>
  )
}
