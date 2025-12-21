import { useState, useEffect } from 'react'
import { Alert, AlertActions, AlertDescription, AlertTitle, AlertBody } from '@/components/alert'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import {
  userTypeOptions,
  notificationModeOptions,
  backlinkAppPageOptions,
  notificationFilterOptions,
  customerTypeOptions,
  zoneOptions,
  regionOptions,
} from '../services/pushNotificationService'

export default function AddNotificationAlert({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    userType: 'Customer',
    notificationMode: 'Send Instant',
    backlinkAppPage: 'Home',
    notificationFilter: 'All',
    dateTime: '',
    url: '',
    customerType: 'Mechanic',
    zone: '',
    region: '',
    title: '',
    description: '',
    image: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        userType: 'Customer',
        notificationMode: 'Send Instant',
        backlinkAppPage: 'Home',
        notificationFilter: 'All',
        dateTime: '',
        url: '',
        customerType: 'Mechanic',
        zone: '',
        region: '',
        title: '',
        description: '',
        image: '',
      })
    }
  }, [isOpen])

  const handleAdd = async () => {
    if (!formData.title.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      const newNotification = {
        type: 'All',
        pageType: '1',
        title: formData.title,
        description: formData.description,
        image: formData.image,
        dateTime: formData.dateTime || new Date().toISOString().slice(0, 19).replace('T', ' '),
        url: formData.url,
        userType: formData.userType,
        customerType: formData.customerType,
        status: formData.notificationMode,
      }
      onAdd(newNotification)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  return (
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Add Push Notification</AlertTitle>
      <AlertDescription>Fill in the details to create a new push notification.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl max-h-[60vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="newUserType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                User Type
              </label>
              <Select
                id="newUserType"
                value={formData.userType}
                onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
              >
                {userTypeOptions.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="newNotificationMode"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Notification Mode (Sent)
              </label>
              <Select
                id="newNotificationMode"
                value={formData.notificationMode}
                onChange={(e) => setFormData({ ...formData, notificationMode: e.target.value })}
              >
                <option value="">Please select</option>
                {notificationModeOptions.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label
                htmlFor="newBacklinkAppPage"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Backlink App Page
              </label>
              <Select
                id="newBacklinkAppPage"
                value={formData.backlinkAppPage}
                onChange={(e) => setFormData({ ...formData, backlinkAppPage: e.target.value })}
              >
                {backlinkAppPageOptions.map((page) => (
                  <option key={page} value={page}>
                    {page}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="newNotificationFilter"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Notification Filter
              </label>
              <Select
                id="newNotificationFilter"
                value={formData.notificationFilter}
                onChange={(e) => setFormData({ ...formData, notificationFilter: e.target.value })}
              >
                {notificationFilterOptions.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="newDateTime" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Date Time
            </label>
            <Input
              id="newDateTime"
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newUrl" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Attached URL
            </label>
            <Input
              id="newUrl"
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="Enter URL"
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
              {customerTypeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="newZone" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Zone
              </label>
              <Select
                id="newZone"
                value={formData.zone}
                onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
              >
                <option value="">Please select</option>
                {zoneOptions.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label htmlFor="newRegion" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Region
              </label>
              <Select
                id="newRegion"
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
              >
                <option value="">Please select</option>
                {regionOptions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="newTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <Input
              id="newTitle"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter title"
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
              placeholder="Enter description"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="newImage" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Image
            </label>
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-6 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">Drop files here to upload</p>
              <Input
                id="newImage"
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="Or enter image URL"
              />
            </div>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleAdd} disabled={!formData.title.trim() || isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
