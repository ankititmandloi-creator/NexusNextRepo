import { useState, useEffect } from 'react'
import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { languages, customerTypes } from '../services/termsAndConditionsService'

export default function EditTncAlert({ isOpen, onClose, tnc, onSave }) {
  const [formData, setFormData] = useState({
    tncTitle: '',
    language: 'en',
    tncPoints: '',
    customerType: customerTypes[0],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (tnc && isOpen) {
      setFormData({
        tncTitle: tnc.tncTitle,
        language: tnc.language,
        tncPoints: tnc.tncPoints,
        customerType: tnc.customerType,
      })
    }
  }, [tnc, isOpen])

  const handleSave = async () => {
    if (!tnc || !formData.tncTitle.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onSave(tnc.id, formData)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  if (!tnc) return null

  return (
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Edit Terms And Condition</AlertTitle>
      <AlertDescription>Update the terms and condition information below.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl">
          <div className="space-y-2">
            <label htmlFor="editTncTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tnc Title
            </label>
            <Input
              id="editTncTitle"
              type="text"
              value={formData.tncTitle}
              onChange={(e) => setFormData({ ...formData, tncTitle: e.target.value })}
              placeholder="Enter TnC title"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="editLanguage" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Language
            </label>
            <Select
              id="editLanguage"
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="editTncPoints" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              TnC Points
            </label>
            <Textarea
              id="editTncPoints"
              value={formData.tncPoints}
              onChange={(e) => setFormData({ ...formData, tncPoints: e.target.value })}
              placeholder="Enter terms and conditions points"
              rows={8}
            />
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
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.tncTitle.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
