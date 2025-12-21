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

export default function EditNotificationAlert({ isOpen, onClose, notification, onSave }) {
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
    if (notification && isOpen) {
      setFormData({
        userType: notification.userType,
        notificationMode: notification.status,
        backlinkAppPage: 'Home',
        notificationFilter: 'All',
        dateTime: notification.dateTime,
        url: notification.url,
        customerType: notification.customerType,
        zone: '',
        region: '',
        title: notification.title,
        description: notification.description,
        image: notification.image,
      })
    }
  }, [notification, isOpen])

  const handleSave = async () => {
    if (!notification || !formData.title.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      const updatedNotification = {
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
      onSave(notification.id, updatedNotification)
      setIsSubmitting(false)
      onClose()
    }, 300)
  }

  const handleCancel = () => {
    onClose()
  }

  if (!notification) return null

  return (
    <Alert open={isOpen} onClose={handleCancel} size="3xl">
      <AlertTitle>Edit Push Notification</AlertTitle>
      <AlertDescription>Update the push notification information below.</AlertDescription>
      <AlertBody>
        <div className="space-y-4 max-w-4xl max-h-[60vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="editUserType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                User Type
              </label>
              <Select
                id="editUserType"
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
                htmlFor="editNotificationMode"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Notification Mode (Sent)
              </label>
              <Select
                id="editNotificationMode"
                value={formData.notificationMode}
                onChange={(e) => setFormData({ ...formData, notificationMode: e.target.value })}
              >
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
                htmlFor="editBacklinkAppPage"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Backlink App Page
              </label>
              <Select
                id="editBacklinkAppPage"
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
                htmlFor="editNotificationFilter"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Notification Filter
              </label>
              <Select
                id="editNotificationFilter"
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
            <label htmlFor="editDateTime" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Date Time
            </label>
            <Input
              id="editDateTime"
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="editUrl" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Attached URL
            </label>
            <Input
              id="editUrl"
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="Enter URL"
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
              {customerTypeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="editZone" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Zone
              </label>
              <Select
                id="editZone"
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
              <label htmlFor="editRegion" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Region
              </label>
              <Select
                id="editRegion"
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
            <label htmlFor="editTitle" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <Input
              id="editTitle"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter title"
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
              placeholder="Enter description"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="editImage" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Image
            </label>
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-6 text-center">
              <Input
                id="editImage"
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="Drop files here to upload"
              />
            </div>
          </div>
        </div>
      </AlertBody>
      <AlertActions>
        <Button plain onClick={handleCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button color="dark/zinc" onClick={handleSave} disabled={!formData.title.trim() || isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
      </AlertActions>
    </Alert>
  )
}
