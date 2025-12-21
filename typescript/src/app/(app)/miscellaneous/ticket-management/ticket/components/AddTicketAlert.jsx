import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { ticketStatuses, ticketTags, assignees } from '../services/ticketService'

export default function AddTicketAlert({ isOpen, onClose, onAdd }) {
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
    if (!isOpen) {
      setFormData({
        subject: '',
        description: '',
        status: 'Open',
        tag: ticketTags[0],
        assignedTo: assignees[0],
        customerName: '',
        contactNumber: '',
      })
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!formData.subject.trim() || !formData.description.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onAdd(formData)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Create New Ticket</AlertTitle>
      <AlertDescription>
        Fill in the details to create a new support ticket.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="newSubject" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Subject
            </label>
            <Input
              id="newSubject"
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Enter ticket subject"
              autoFocus
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="newDescription" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Description
            </label>
            <Textarea
              id="newDescription"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter ticket description"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="newStatus" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Status
              </label>
              <Select
                id="newStatus"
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
              <label htmlFor="newTag" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Tag
              </label>
              <Select
                id="newTag"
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
            <label htmlFor="newAssignedTo" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Assign To
            </label>
            <Select
              id="newAssignedTo"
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
              <label htmlFor="newCustomerName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Customer Name
              </label>
              <Input
                id="newCustomerName"
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Enter customer name"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="newContactNumber" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Contact Number
              </label>
              <Input
                id="newContactNumber"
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
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.subject.trim() || !formData.description.trim() || isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
