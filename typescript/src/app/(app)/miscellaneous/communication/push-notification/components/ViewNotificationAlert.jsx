import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewNotificationAlert({ isOpen, onClose, notification }) {
  if (!notification) return null

  return (
    <Alert open={isOpen} onClose={onClose} size="3xl">
      <AlertTitle>Push Notification Details</AlertTitle>
      <AlertDescription>View the complete details of the selected push notification below.</AlertDescription>
      <AlertBody>
        <div className="space-y-3 max-w-4xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">ID</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.id}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Type</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.type}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Title</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.title}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Page Type</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.pageType}</span>
            </div>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Description</span>
            <span className="text-zinc-600 dark:text-zinc-400">{notification.description}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Date Time</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.dateTime}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Status</span>
              <span
                className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                  notification.status === 'Delivered'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : notification.status === 'Failed'
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                }`}
              >
                {notification.status}
              </span>
            </div>
          </div>

          {notification.url && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">URL</span>
              <a
                href={notification.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {notification.url}
              </a>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">User Type</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.userType}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer Type</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.customerType}</span>
            </div>
          </div>

          {notification.image && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Image</span>
              <span className="text-zinc-600 dark:text-zinc-400">{notification.image}</span>
            </div>
          )}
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
