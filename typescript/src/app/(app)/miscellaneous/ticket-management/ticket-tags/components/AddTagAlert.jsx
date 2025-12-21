import { useState, useEffect } from 'react'
import { Alert, AlertTitle, AlertDescription, AlertBody, AlertActions } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { assignToOptions } from '../services/ticketTagService'

export default function AddTagAlert({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'loyalty',
    userType: 'customer',
    customerType: 'Distributor',
    assignTo: assignToOptions[0],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: '',
        type: 'loyalty',
        userType: 'customer',
        customerType: 'Distributor',
        assignTo: assignToOptions[0],
      })
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!formData.name.trim()) return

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
      <AlertTitle>Create Ticket Tag</AlertTitle>
      <AlertDescription>
        Add a new ticket tag to organize and assign tickets.
      </AlertDescription>
      <AlertBody>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="newName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Name
            </label>
            <Input
              id="newName"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter ticket tag name"
              autoFocus
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="newType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Type
            </label>
            <Select
              id="newType"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="loyalty">Loyalty</option>
              <option value="sfa">SFA</option>
              <option value="dms">DMS</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="newUserType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              User Type
            </label>
            <Select
              id="newUserType"
              value={formData.userType}
              onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
            >
              <option value="customer">Customer</option>
              <option value="employee">Employee</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="newCustomerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Customer Type
            </label>
            <Select
              id="newCustomerType"
              value={formData.customerType}
              onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}
            >
              <option value="Distributor">Distributor</option>
              <option value="Mechanic">Mechanic</option>
              <option value="Plant">Plant</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="newAssignTo" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Assign To
            </label>
            <Select
              id="newAssignTo"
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
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.name.trim() || isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
