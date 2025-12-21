'use client'

import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Textarea } from '@/components/textarea'
import { Combobox, ComboboxOption } from '@/components/combobox'
import { typeOptions, statusOptions, sampleCustomers } from '../services/creditNoteApi'

export default function CreateCreditNoteModal({
  isOpen,
  onClose,
  createForm,
  onFormChange,
  onSubmit,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Create Credit Note
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Type*
            </label>
            <Select
              value={createForm.type}
              onChange={(e) => onFormChange({ ...createForm, type: e.target.value })}
            >
              <option value="">Please select</option>
              {typeOptions.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </Select>
          </div>

          {/* Firm Name (Searchable) */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Firm Name*
            </label>
            <Combobox
              value={createForm.selectedCustomer}
              onChange={(customer) =>
                onFormChange({ ...createForm, selectedCustomer: customer })
              }
              options={sampleCustomers}
              displayValue={(customer) => customer?.firmName ?? ''}
              placeholder="Search Customer Mobile|Name|Email"
            >
              {(customer) => (
                <ComboboxOption value={customer}>
                  <div>
                    <div className="font-medium">{customer.firmName}</div>
                    <div className="text-xs text-zinc-500">
                      {customer.mobile} • {customer.email}
                    </div>
                  </div>
                </ComboboxOption>
              )}
            </Combobox>
          </div>

          {/* Points */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Points*
            </label>
            <Input
              type="number"
              min="1"
              value={createForm.points}
              onChange={(e) => onFormChange({ ...createForm, points: e.target.value })}
            />
          </div>

          {/* Narration */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Narration
            </label>
            <Textarea
              value={createForm.narration}
              onChange={(e) => onFormChange({ ...createForm, narration: e.target.value })}
              placeholder="Enter narration"
              rows={3}
            />
          </div>

          {/* Attachment */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Attachment
            </label>
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-8 text-center">
              <Input
                type="file"
                onChange={(e) =>
                  onFormChange({ ...createForm, attachment: e.target.files[0] })
                }
                className="hidden"
                id="credit-note-file-upload"
              />
              <label
                htmlFor="credit-note-file-upload"
                className="cursor-pointer text-sm text-zinc-600 dark:text-zinc-400"
              >
                Drop files here to upload
              </label>
              {createForm.attachment && (
                <p className="mt-2 text-sm text-zinc-900 dark:text-zinc-100">
                  {createForm.attachment.name}
                </p>
              )}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Status*
            </label>
            <Select
              value={createForm.status}
              onChange={(e) => onFormChange({ ...createForm, status: e.target.value })}
            >
              {statusOptions.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.name}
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
            Create Credit Note
          </Button>
        </div>
      </div>
    </div>
  )
}
