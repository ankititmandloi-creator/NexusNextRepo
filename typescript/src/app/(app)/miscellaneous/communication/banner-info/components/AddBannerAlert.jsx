import { useState, useEffect } from 'react'
import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import MultiSelect from './MultiSelect.jsx'
import { bannerTypes, languages, customerTypeOptions, employeeDesignationOptions } from '../services/bannerInfoService'

export default function AddBannerAlert({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    bannerTitle: '',
    language: 'en',
    bannerType: bannerTypes[0],
    bannerLink: '',
    bannerAttachment: '',
    customerType: [],
    employeeDesignation: [],
    bannerDetails: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        bannerTitle: '',
        language: 'en',
        bannerType: bannerTypes[0],
        bannerLink: '',
        bannerAttachment: '',
        customerType: [],
        employeeDesignation: [],
        bannerDetails: '',
      })
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!formData.bannerTitle.trim()) return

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
      <AlertTitle>Add New Banner</AlertTitle>
      <AlertDescription>Fill in the details to create a new banner.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            <label htmlFor="newBannerTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Title
            </label>
            <Input
              id="newBannerTitle"
              type="text"
              value={formData.bannerTitle}
              onChange={(e) => setFormData({ ...formData, bannerTitle: e.target.value })}
              placeholder="Enter banner title"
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
            <label htmlFor="newBannerDetails" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Details
            </label>
            <Textarea
              id="newBannerDetails"
              value={formData.bannerDetails}
              onChange={(e) => setFormData({ ...formData, bannerDetails: e.target.value })}
              placeholder="Enter banner details"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newBannerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Type
            </label>
            <Select
              id="newBannerType"
              value={formData.bannerType}
              onChange={(e) => setFormData({ ...formData, bannerType: e.target.value })}
            >
              <option value="">Please select</option>
              {bannerTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="newBannerLink" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Link
            </label>
            <Input
              id="newBannerLink"
              type="text"
              value={formData.bannerLink}
              onChange={(e) => setFormData({ ...formData, bannerLink: e.target.value })}
              placeholder="Enter banner link (optional)"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newBannerAttachment" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Attachment
            </label>
            <Input
              id="newBannerAttachment"
              type="text"
              value={formData.bannerAttachment}
              onChange={(e) => setFormData({ ...formData, bannerAttachment: e.target.value })}
              placeholder="Enter banner attachment"
            />
          </div>

          <MultiSelect
            label="Customer Type"
            options={customerTypeOptions}
            selectedValues={formData.customerType}
            onChange={(values) => setFormData({ ...formData, customerType: values })}
          />

          <MultiSelect
            label="Employee Designation"
            options={employeeDesignationOptions}
            selectedValues={formData.employeeDesignation}
            onChange={(values) => setFormData({ ...formData, employeeDesignation: values })}
          />
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.bannerTitle.trim() || isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
