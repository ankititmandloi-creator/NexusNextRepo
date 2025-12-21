import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewRoleAlert({ isOpen, onClose, role }) {
  if (!role) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Role Details</AlertTitle>
      <AlertDescription>View the complete details of the selected role below.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">ID</span>
            <span className="text-zinc-600 dark:text-zinc-400">{role.id}</span>
          </div>
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Title</span>
            <span className="text-zinc-600 dark:text-zinc-400">{role.title}</span>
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
