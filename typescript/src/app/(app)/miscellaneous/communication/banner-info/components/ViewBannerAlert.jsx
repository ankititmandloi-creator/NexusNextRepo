import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewBannerAlert({ isOpen, onClose, banner }) {
  if (!banner) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Banner Details - {banner.bannerTitle}</AlertTitle>
      <AlertDescription>View the complete details of the selected banner below.</AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">ID:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{banner.id}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Language:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{banner.language}</span>
            </div>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Banner Title:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{banner.bannerTitle}</span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Banner Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{banner.bannerType}</span>
          </div>

          {banner.bannerLink && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Banner Link:</span>
              <a
                href={banner.bannerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {banner.bannerLink}
              </a>
            </div>
          )}

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Banner Attachment:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{banner.bannerAttachment}</span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer Type:</span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {banner.customerType.join(', ') || 'None'}
            </span>
          </div>

          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Employee Designation:</span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {banner.employeeDesignation.join(', ') || 'None'}
            </span>
          </div>

          {banner.bannerDetails && (
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Banner Details:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{banner.bannerDetails}</span>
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
