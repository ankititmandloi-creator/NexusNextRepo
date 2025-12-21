'use client'

import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import {
  leadSourceOptions,
  leadScopeOptions,
  leadTypeOptions,
  leadPriorityOptions,
  availablePartners,
} from '../services/leadManagerApi'

export default function AddLeadModal({
  isOpen,
  onClose,
  addForm,
  onFormChange,
  onSubmit,
  onAddContactClick,
  onRemoveContact,
  onPartnerToggle,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Create Lead Management
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Lead Date, Source, Scope */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Date*
              </label>
              <Input
                type="date"
                value={addForm.leadDate}
                onChange={(e) => onFormChange({ ...addForm, leadDate: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Source*
              </label>
              <Select
                value={addForm.leadSource}
                onChange={(e) => onFormChange({ ...addForm, leadSource: e.target.value })}
              >
                <option value="">Please select</option>
                {leadSourceOptions.map((source) => (
                  <option key={source.id} value={source.id}>
                    {source.name}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Scope*
              </label>
              <Select
                value={addForm.leadScope}
                onChange={(e) => onFormChange({ ...addForm, leadScope: e.target.value })}
              >
                <option value="">Please select</option>
                {leadScopeOptions.map((scope) => (
                  <option key={scope.id} value={scope.id}>
                    {scope.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Lead Type and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Type*
              </label>
              <Select
                value={addForm.leadType}
                onChange={(e) => onFormChange({ ...addForm, leadType: e.target.value })}
              >
                {leadTypeOptions.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Priority*
              </label>
              <Select
                value={addForm.leadPriority}
                onChange={(e) => onFormChange({ ...addForm, leadPriority: e.target.value })}
              >
                {leadPriorityOptions.map((priority) => (
                  <option key={priority.id} value={priority.id}>
                    {priority.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Lead Title */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Lead Title*
            </label>
            <Input
              type="text"
              value={addForm.leadTitle}
              onChange={(e) => onFormChange({ ...addForm, leadTitle: e.target.value })}
              placeholder="Enter lead title"
            />
          </div>

          {/* Lead Description */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Lead Description
            </label>
            <Textarea
              value={addForm.leadDescription}
              onChange={(e) => onFormChange({ ...addForm, leadDescription: e.target.value })}
              placeholder="Enter lead description"
              rows={3}
            />
          </div>

          {/* Lead Address */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Lead Address
            </label>
            <Textarea
              value={addForm.leadAddress}
              onChange={(e) => onFormChange({ ...addForm, leadAddress: e.target.value })}
              placeholder="Enter lead address"
              rows={2}
            />
          </div>

          {/* Lead Estimate, Delivery Date, Followup Date */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Lead Estimate (in Rs.)
              </label>
              <Input
                type="number"
                value={addForm.leadEstimate}
                onChange={(e) => onFormChange({ ...addForm, leadEstimate: e.target.value })}
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Estimated Delivery Date
              </label>
              <Input
                type="date"
                value={addForm.estimatedDeliveryDate}
                onChange={(e) =>
                  onFormChange({ ...addForm, estimatedDeliveryDate: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Next Followup Date
              </label>
              <Input
                type="date"
                value={addForm.nextFollowupDate}
                onChange={(e) => onFormChange({ ...addForm, nextFollowupDate: e.target.value })}
              />
            </div>
          </div>

          {/* Lead Contacts */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Lead Contact
              </label>
              <Button color="dark/zinc" onClick={onAddContactClick}>
                <PlusIcon />
                Add lead contact
              </Button>
            </div>

            <div className="border border-zinc-950/10 dark:border-white/10 rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
                <thead className="bg-zinc-50 dark:bg-zinc-900">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Person Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Mobile
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Designation
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Contact Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-700">
                  {addForm.contacts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400"
                      >
                        No contacts added. Click "Add lead contact" to add contacts.
                      </td>
                    </tr>
                  ) : (
                    addForm.contacts.map((contact) => (
                      <tr key={contact.id}>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {contact.personName}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {contact.mobileNumber}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {contact.emailAddress}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {contact.designation}
                        </td>
                        <td className="px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                          {contact.contactType}
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            plain
                            onClick={() => onRemoveContact(contact.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lead Partner Assigned (Multiselect) */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Lead Partner Assigned
            </label>
            <div className="border border-zinc-950/10 dark:border-white/10 rounded-lg p-4 space-y-2">
              {availablePartners.map((partner) => (
                <label key={partner.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={addForm.leadPartnerAssigned.includes(partner.name)}
                    onChange={() => onPartnerToggle(partner.id)}
                    className="rounded border-zinc-300 text-zinc-900 focus:ring-zinc-500"
                  />
                  <span className="text-sm text-zinc-900 dark:text-zinc-100">
                    {partner.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Attachment */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Attachment
            </label>
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-8 text-center">
              <Input
                type="file"
                onChange={(e) => onFormChange({ ...addForm, attachment: e.target.files[0] })}
                className="hidden"
                id="lead-file-upload"
              />
              <label
                htmlFor="lead-file-upload"
                className="cursor-pointer text-sm text-zinc-600 dark:text-zinc-400"
              >
                Drop files here to upload
              </label>
              {addForm.attachment && (
                <p className="mt-2 text-sm text-zinc-900 dark:text-zinc-100">
                  {addForm.attachment.name}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button plain onClick={onClose}>
            Cancel
          </Button>
          <Button color="dark/zinc" onClick={onSubmit}>
            Create Lead
          </Button>
        </div>
      </div>
    </div>
  )
}
