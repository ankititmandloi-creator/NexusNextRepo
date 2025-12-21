import { useState, useEffect } from 'react'
import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import MultiSelect from './MultiSelect.jsx'
import { bannerTypes, languages, customerTypeOptions, employeeDesignationOptions } from '../services/bannerInfoService'

export default function EditBannerAlert({ isOpen, onClose, banner, onSave }) {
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
    if (banner && isOpen) {
      setFormData({
        bannerTitle: banner.bannerTitle,
        language: banner.language,
        bannerType: banner.bannerType,
        bannerLink: banner.bannerLink,
        bannerAttachment: banner.bannerAttachment,
        customerType: banner.customerType,
        employeeDesignation: banner.employeeDesignation,
        bannerDetails: banner.bannerDetails || '',
      })
    }
  }, [banner, isOpen])

  const handleSave = async () => {
    if (!banner || !formData.bannerTitle.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      onSave(banner.id, formData)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  if (!banner) return null

  return (
    <Alert open={isOpen} onClose={handleCancel}>
      <AlertTitle>Edit Banner</AlertTitle>
      <AlertDescription>Update the banner information below.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            <label htmlFor="editBannerTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Title
            </label>
            <Input
              id="editBannerTitle"
              type="text"
              value={formData.bannerTitle}
              onChange={(e) => setFormData({ ...formData, bannerTitle: e.target.value })}
              placeholder="Enter banner title"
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
            <label htmlFor="editBannerDetails" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Details
            </label>
            <Textarea
              id="editBannerDetails"
              value={formData.bannerDetails}
              onChange={(e) => setFormData({ ...formData, bannerDetails: e.target.value })}
              placeholder="Enter banner details"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="editBannerType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Type
            </label>
            <Select
              id="editBannerType"
              value={formData.bannerType}
              onChange={(e) => setFormData({ ...formData, bannerType: e.target.value })}
            >
              {bannerTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="editBannerLink" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Link
            </label>
            <Input
              id="editBannerLink"
              type="text"
              value={formData.bannerLink}
              onChange={(e) => setFormData({ ...formData, bannerLink: e.target.value })}
              placeholder="Enter banner link (optional)"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="editBannerAttachment" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Banner Attachment
            </label>
            <Input
              id="editBannerAttachment"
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
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.bannerTitle.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
