import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewTncAlert({ isOpen, onClose, tnc }) {
  if (!tnc) return null

  return (
    <Alert open={isOpen} onClose={onClose} size="3xl">
      <AlertTitle>Terms And Condition Details</AlertTitle>
      <AlertDescription>View the complete details of the selected terms and condition below.</AlertDescription>
      <AlertBody>
        <div className="space-y-3 max-w-4xl">
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">ID</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tnc.id}</span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Tnc Title</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tnc.tncTitle}</span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Language</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tnc.language}</span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">TnC Points</span>
            <div className="text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap bg-zinc-50 dark:bg-zinc-900 p-3 rounded-lg mt-1">
              {tnc.tncPoints}
            </div>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer Type</span>
            <span className="text-zinc-600 dark:text-zinc-400">{tnc.customerType}</span>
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
