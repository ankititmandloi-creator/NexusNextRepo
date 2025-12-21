'use client'

import { Button } from '@/components/button'
import { Badge } from '@/components/badge'

export default function ViewLeadModal({ isOpen, onClose, selectedLead, getStatusColor }) {
  if (!isOpen || !selectedLead) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm overflow-hidden">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-zinc-950/10 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              Lead Details
            </h2>
            <div className="text-lg font-semibold text-zinc-700 dark:text-zinc-300">
              {selectedLead.leadTitle}
            </div>
          </div>
          <Badge color={getStatusColor(selectedLead.leadStatus)} className="text-base px-4 py-2">
            {selectedLead.leadStatus}
          </Badge>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Lead Information */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Lead ID
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLead.leadID}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Lead Date
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLead.leadDate}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Lead Type
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLead.leadType}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Lead Priority
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLead.leadPriority}
              </div>
            </div>
          </div>

          {/* Lead Details */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Lead Information
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">Source:</span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.leadSource}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">Scope:</span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.leadScope}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  Description:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.leadDescription}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">Address:</span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.leadAddress}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  Estimate:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  ₹{selectedLead.leadEstimate.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  Estimated Delivery:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.estimatedDeliveryDate}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  Next Followup:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.nextFollowupDate}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  Partners Assigned:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100">
                  {selectedLead.leadPartnerAssigned.join(', ') || 'None'}
                </span>
              </div>
            </div>
          </div>

          {/* Contacts */}
          <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Lead Contacts
            </h3>
            {selectedLead.contacts.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">No contacts available</p>
            ) : (
              <div className="space-y-3">
                {selectedLead.contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg space-y-1"
                  >
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      {contact.personName}
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {contact.mobileNumber} • {contact.emailAddress}
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {contact.designation} • {contact.contactType}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Attachment */}
          {selectedLead.attachment && (
            <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                Attachment
              </h3>
              <div className="text-sm text-zinc-900 dark:text-zinc-100">
                {selectedLead.attachment}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-zinc-950/10 dark:border-white/10 flex justify-end gap-3">
          <Button color="dark/zinc" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
