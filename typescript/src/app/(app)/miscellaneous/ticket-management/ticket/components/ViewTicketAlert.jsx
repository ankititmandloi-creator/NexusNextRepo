import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'

export default function ViewTicketAlert({ isOpen, onClose, ticket }) {
  if (!ticket) return null

  return (
    <Alert open={isOpen} onClose={onClose}>
      <AlertTitle>Ticket Details - {ticket.ticketId}</AlertTitle>
      <AlertDescription>
        View the complete details of the selected ticket below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Ticket ID:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{ticket.ticketId}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Status:</span>
              <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                ticket.status === 'Open' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                ticket.status === 'In progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
              }`}>
                {ticket.status}
              </span>
            </div>
          </div>
          
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Subject:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{ticket.subject}</span>
          </div>
          
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Description:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{ticket.description}</span>
          </div>
          
          <div>
            <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Tag:</span>
            <span className="text-zinc-600 dark:text-zinc-400">{ticket.tag}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Assigned To:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{ticket.assignedTo}</span>
            </div>
            <div>
              <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Created Date:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{ticket.createdDate}</span>
            </div>
          </div>
          
          {ticket.customerName && (
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-200 dark:border-zinc-700">
              <div>
                <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Customer Name:</span>
                <span className="text-zinc-600 dark:text-zinc-400">{ticket.customerName}</span>
              </div>
              <div>
                <span className="font-medium text-zinc-700 dark:text-zinc-300 block">Contact Number:</span>
                <span className="text-zinc-600 dark:text-zinc-400">{ticket.contactNumber}</span>
              </div>
            </div>
          )}
        </div>
      </AlertBody>
      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>Close</Button>
      </AlertActions>
    </Alert>
  )
}
