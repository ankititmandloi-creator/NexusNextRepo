'use client'

import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { contactTypeOptions } from '../services/leadManagerApi'

export default function AddContactModal({
  isOpen,
  onClose,
  contactForm,
  onFormChange,
  onSubmit,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-3xl">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Create Lead Contact
          </h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Person Name*
              </label>
              <Input
                type="text"
                value={contactForm.personName}
                onChange={(e) =>
                  onFormChange({ ...contactForm, personName: e.target.value })
                }
                placeholder="Enter person name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Mobile Number*
              </label>
              <Input
                type="tel"
                value={contactForm.mobileNumber}
                onChange={(e) =>
                  onFormChange({ ...contactForm, mobileNumber: e.target.value })
                }
                placeholder="+91 9876543210"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Email Address
              </label>
              <Input
                type="email"
                value={contactForm.emailAddress}
                onChange={(e) =>
                  onFormChange({ ...contactForm, emailAddress: e.target.value })
                }
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Designation
              </label>
              <Input
                type="text"
                value={contactForm.designation}
                onChange={(e) =>
                  onFormChange({ ...contactForm, designation: e.target.value })
                }
                placeholder="Enter designation"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Contact Type*
            </label>
            <Select
              value={contactForm.contactType}
              onChange={(e) => onFormChange({ ...contactForm, contactType: e.target.value })}
            >
              <option value="">Please select</option>
              {contactTypeOptions.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button plain onClick={onClose}>
            Cancel
          </Button>
          <Button color="dark/zinc" onClick={onSubmit}>
            Add Contact
          </Button>
        </div>
      </div>
    </div>
  )
}
