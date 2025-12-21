import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { assignToOptions } from '../services/ticketTagService'

export default function EditTagAlert({ isOpen, onClose, tag, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'loyalty',
    userType: 'customer',
    customerType: 'Distributor',
    assignTo: assignToOptions[0],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (tag && isOpen) {
      setFormData({
        name: tag.name,
        type: tag.type,
        userType: tag.userType,
        customerType: tag.customerType,
        assignTo: tag.assignTo,
      })
    }
  }, [tag, isOpen])

  const handleSave = async () => {
    if (!tag || !formData.name.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onSave(tag.id, formData)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  if (!tag) return null

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Edit Ticket Tag</AlertTitle>
      <AlertDescription>
        Update the ticket tag information below.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="editName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Name
            </label>
            <Input
              id="editName"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter ticket tag name"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="editType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Type
            </label>
            <Select
              id="editType"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="loyalty">Loyalty</option>
              <option value="sfa">SFA</option>
              <option value="dms">DMS</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="editUserType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              User Type
            </label>
            <Select
              id="editUserType"
              value={formData.userType}
              onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
            >
              <option value="customer">Customer</option>
              <option value="employee">Employee</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="editCustomerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Customer Type
            </label>
            <Select
              id="editCustomerType"
              value={formData.customerType}
              onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}
            >
              <option value="Distributor">Distributor</option>
              <option value="Mechanic">Mechanic</option>
              <option value="Plant">Plant</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="editAssignTo" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Assign To
            </label>
            <Select
              id="editAssignTo"
              value={formData.assignTo}
              onChange={(e) => setFormData({ ...formData, assignTo: e.target.value })}
            >
              {assignToOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.name.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
