import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewStatusAlert({ isOpen, onClose, status }) {
  if (!status) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Ticket Status Details</AlertTitle>
      <AlertDescription>
        View the details of the selected ticket status below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">ID:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{status.id}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Status Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{status.name}</span>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>Close</Button>
      </AlertActions>
    </Alert>
  )
}
