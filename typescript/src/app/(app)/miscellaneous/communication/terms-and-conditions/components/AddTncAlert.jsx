import { useState, useEffect } from 'react'
import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { languages, customerTypes } from '../services/termsAndConditionsService'

export default function AddTncAlert({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    tncTitle: '',
    language: 'en',
    tncPoints: '',
    customerType: customerTypes[0],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        tncTitle: '',
        language: 'en',
        tncPoints: '',
        customerType: customerTypes[0],
      })
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!formData.tncTitle.trim()) return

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
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Create Terms And Condition</AlertTitle>
      <AlertDescription>Fill in the details to create new terms and conditions.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl">
          <div className="space-y-2">
            <label htmlFor="newTncTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tnc Title
            </label>
            <Input
              id="newTncTitle"
              type="text"
              value={formData.tncTitle}
              onChange={(e) => setFormData({ ...formData, tncTitle: e.target.value })}
              placeholder="Enter TnC title"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newLanguage" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Language
            </label>
            <Select
              id="newLanguage"
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            >
              <option value="">Please select</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="newTncPoints" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              TnC Points
            </label>
            <Textarea
              id="newTncPoints"
              value={formData.tncPoints}
              onChange={(e) => setFormData({ ...formData, tncPoints: e.target.value })}
              placeholder="Enter terms and conditions points"
              rows={8}
            />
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
              {customerTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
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
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.tncTitle.trim() || isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
