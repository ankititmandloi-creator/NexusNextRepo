import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { ticketStatuses, ticketTags, assignees } from '../services/ticketService'

export default function EditTicketAlert({ isOpen, onClose, ticket, onSave }) {
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    status: 'Open',
    tag: ticketTags[0],
    assignedTo: assignees[0],
    customerName: '',
    contactNumber: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (ticket && isOpen) {
      setFormData({
        subject: ticket.subject,
        description: ticket.description,
        status: ticket.status,
        tag: ticket.tag,
        assignedTo: ticket.assignedTo,
        customerName: ticket.customerName || '',
        contactNumber: ticket.contactNumber || '',
      })
    }
  }, [ticket, isOpen])

  const handleSave = async () => {
    if (!ticket || !formData.subject.trim() || !formData.description.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onSave(ticket.id, formData)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  if (!ticket) return null

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Edit Ticket - {ticket.ticketId}</AlertTitle>
      <AlertDescription>
        Update the ticket information below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="editSubject" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Subject
            </label>
            <Input
              id="editSubject"
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Enter ticket subject"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="editDescription" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Description
            </label>
            <Textarea
              id="editDescription"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter ticket description"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="editStatus" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Status
              </label>
              <Select
                id="editStatus"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                {ticketStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label htmlFor="editTag" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Tag
              </label>
              <Select
                id="editTag"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
              >
                {ticketTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="editAssignedTo" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Assign To
            </label>
            <Select
              id="editAssignedTo"
              value={formData.assignedTo}
              onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
            >
              {assignees.map((assignee) => (
                <option key={assignee} value={assignee}>
                  {assignee}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="editCustomerName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Customer Name
              </label>
              <Input
                id="editCustomerName"
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Enter customer name"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="editContactNumber" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Contact Number
              </label>
              <Input
                id="editContactNumber"
                type="text"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                placeholder="Enter contact number"
              />
            </div>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.subject.trim() || !formData.description.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
