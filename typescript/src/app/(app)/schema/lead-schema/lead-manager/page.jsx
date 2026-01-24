'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/button'
import { Heading } from '@/components/heading'
import { Badge } from '@/components/badge'
import { Select } from '@/components/select'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/components/dropdown'
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/16/solid'
import {
  fetchLeads,
  createLead,
  leadStatusOptions,
  leadSourceOptions,
  leadScopeOptions,
  leadTypeOptions,
  leadPriorityOptions,
  contactTypeOptions,
  availablePartners,
} from './services/leadManagerApi'
import AddLeadModal from './components/AddLeadModal'
import AddContactModal from './components/AddContactModal'
import ViewLeadModal from './components/ViewLeadModal'

const ITEMS_PER_PAGE = 10

export default function LeadManagerPage() {
  const [leads, setLeads] = useState([])
  const [activeModal, setActiveModal] = useState(null)
  const [selectedLead, setSelectedLead] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add Lead Form State
  const [addForm, setAddForm] = useState({
    leadDate: '',
    leadSource: '',
    leadScope: '',
    leadType: '1',
    leadPriority: '1',
    leadTitle: '',
    leadDescription: '',
    leadAddress: '',
    leadEstimate: '',
    estimatedDeliveryDate: '',
    nextFollowupDate: '',
    leadPartnerAssigned: [],
    contacts: [],
    attachment: null,
  })

  // Add Contact Form State
  const [contactForm, setContactForm] = useState({
    personName: '',
    mobileNumber: '',
    emailAddress: '',
    designation: '',
    contactType: '',
  })

  // Load leads on mount
  useEffect(() => {
    const loadLeads = async () => {
      const data = await fetchLeads()
      setLeads(Array.isArray(data) ? data : [])
    }
    loadLeads()
  }, [])

  // Calculate pagination
  const safeLeads = Array.isArray(leads) ? leads : []
  const totalPages = Math.max(1, Math.ceil(safeLeads.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentLeads = safeLeads.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleAddLeadClick = () => {
    setActiveModal('add')
    setAddForm({
      leadDate: '',
      leadSource: '',
      leadScope: '',
      leadType: '1',
      leadPriority: '1',
      leadTitle: '',
      leadDescription: '',
      leadAddress: '',
      leadEstimate: '',
      estimatedDeliveryDate: '',
      nextFollowupDate: '',
      leadPartnerAssigned: [],
      contacts: [],
      attachment: null,
    })
  }

  const handleAddContactClick = () => {
    setActiveModal('addContact')
    setContactForm({
      personName: '',
      mobileNumber: '',
      emailAddress: '',
      designation: '',
      contactType: '',
    })
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedLead(null)
  }

  const handleStatusChange = (leadId, newStatusId) => {
    const newStatus = leadStatusOptions.find((s) => s.id === newStatusId)
    if (!newStatus) return

    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, leadStatus: newStatus.name } : lead))
    )
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'new':
        return 'sky'
      case 'contacted':
        return 'zinc'
      case 'qualified':
        return 'lime'
      case 'negotiation':
        return 'amber'
      case 'won':
        return 'lime'
      case 'lost':
        return 'red'
      default:
        return 'zinc'
    }
  }

  const handleImportExcel = () => {
    console.log('Import from Excel clicked')
  }

  const handleExportExcel = () => {
    console.log('Export to Excel clicked')
  }

  const handleDownloadFormat = () => {
    console.log('Download Format clicked')
  }

  // Handle partner selection (multiselect)
  const handlePartnerToggle = (partnerId) => {
    const partner = availablePartners.find((p) => p.id === partnerId)
    if (!partner) return

    setAddForm((prev) => {
      const isSelected = prev.leadPartnerAssigned.includes(partner.name)
      return {
        ...prev,
        leadPartnerAssigned: isSelected
          ? prev.leadPartnerAssigned.filter((p) => p !== partner.name)
          : [...prev.leadPartnerAssigned, partner.name],
      }
    })
  }

  // Add contact to lead
  const handleAddContactToLead = () => {
    if (!contactForm.personName || !contactForm.mobileNumber) {
      alert('Please fill all required fields')
      return
    }

    const newContact = {
      id: Date.now().toString(),
      personName: contactForm.personName,
      mobileNumber: contactForm.mobileNumber,
      emailAddress: contactForm.emailAddress,
      designation: contactForm.designation,
      contactType: contactTypeOptions.find((ct) => ct.id === contactForm.contactType)?.name || '',
    }

    setAddForm({
      ...addForm,
      contacts: [...addForm.contacts, newContact],
    })

    setActiveModal('add')
  }

  // Remove contact
  const handleRemoveContact = (id) => {
    setAddForm({
      ...addForm,
      contacts: addForm.contacts.filter((contact) => contact.id !== id),
    })
  }

  // Handle Add Lead Submit
  const handleAddLeadSubmit = async () => {
    if (!addForm.leadTitle || !addForm.leadDate || !addForm.leadSource) {
      alert('Please fill all required fields')
      return
    }

    const sourceOption = leadSourceOptions.find((s) => s.id === addForm.leadSource)
    const scopeOption = leadScopeOptions.find((s) => s.id === addForm.leadScope)
    const typeOption = leadTypeOptions.find((t) => t.id === addForm.leadType)
    const priorityOption = leadPriorityOptions.find((p) => p.id === addForm.leadPriority)

    const safeLeadsForId = Array.isArray(leads) ? leads : []

    const newLeadData = {
      id: `L${Date.now()}`,
      leadTitle: addForm.leadTitle,
      leadID: `LEAD-${new Date().getFullYear()}-${String(safeLeadsForId.length + 1).padStart(3, '0')}`,
      leadDate: addForm.leadDate,
      leadDescription: addForm.leadDescription,
      leadType: typeOption?.name || '',
      leadPriority: priorityOption?.name || '',
      leadSource: sourceOption?.name || '',
      leadStatus: 'New',
      leadScope: scopeOption?.name || '',
      leadEstimate: Number(addForm.leadEstimate) || 0,
      leadAddress: addForm.leadAddress,
      estimatedDeliveryDate: addForm.estimatedDeliveryDate,
      attachment: addForm.attachment?.name || null,
      leadPartnerAssigned: addForm.leadPartnerAssigned,
      nextFollowupDate: addForm.nextFollowupDate,
      contacts: addForm.contacts,
    }

    const response = await createLead(newLeadData)
    const newLead = response.data || newLeadData

    const safeLeadsForUpdate = Array.isArray(leads) ? leads : []
    setLeads([newLead, ...safeLeadsForUpdate])
    closeModal()
  }

  const handleViewLead = (lead) => {
    setSelectedLead(lead)
    setActiveModal('view')
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header - Sticky */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Lead Manager</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all leads in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dropdown>
              <DropdownButton outline>
                Your Data
                <ChevronDownIcon />
              </DropdownButton>
              <DropdownMenu>
                <DropdownItem onClick={handleImportExcel}>Import from Excel</DropdownItem>
                <DropdownItem onClick={handleExportExcel}>Export to Excel</DropdownItem>
                <DropdownItem onClick={handleDownloadFormat}>Download Format</DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <Button color="dark/zinc" onClick={handleAddLeadClick}>
              <PlusIcon />
              Add Lead Management
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Container with synchronized scroll */}
        <div
          className="flex-1 overflow-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar]:h-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-300
          [&::-webkit-scrollbar-thumb]:rounded-full
          dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600"
        >
          <div className="min-w-[2000px]">
            {/* Table Header - Sticky */}
            <div className="sticky top-0 z-10 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
              <div className="w-[5%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
              <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Lead Title</div>
              <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Lead ID</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Lead Date</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Description</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Type</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Priority</div>
              <div className="w-[6%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Source</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status</div>
              <div className="w-[6%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Scope</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Estimate</div>
              <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Delivery</div>
              <div className="w-[7%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Followup</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Change Status</div>
              <div className="w-[6%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Action</div>
            </div>

            {/* Table Body */}
            <div>
              {leads.length === 0 ? (
                <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                  No leads found.
                </div>
              ) : (
                currentLeads.map((lead, index) => (
                  <div
                    key={lead.id}
                    className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${index === currentLeads.length - 1 ? 'border-b-0' : ''
                      }`}
                  >
                    <div className="w-[5%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {lead.id}
                    </div>
                    <div className="w-[8%] text-sm font-medium text-zinc-950 dark:text-white truncate pr-2">
                      {lead.leadTitle}
                    </div>
                    <div className="w-[8%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadID}</div>
                    <div className="w-[7%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadDate}</div>
                    <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400 truncate pr-2">
                      {lead.leadDescription}
                    </div>
                    <div className="w-[7%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadType}</div>
                    <div className="w-[7%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadPriority}</div>
                    <div className="w-[6%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadSource}</div>
                    <div className="w-[7%] pr-2">
                      <Badge color={getStatusColor(lead.leadStatus)}>{lead.leadStatus}</Badge>
                    </div>
                    <div className="w-[6%] text-sm text-zinc-600 dark:text-zinc-400">{lead.leadScope}</div>
                    <div className="w-[7%] text-sm text-zinc-600 dark:text-zinc-400">
                      ₹{lead.leadEstimate.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    </div>
                    <div className="w-[8%] text-sm text-zinc-600 dark:text-zinc-400">
                      {lead.estimatedDeliveryDate}
                    </div>
                    <div className="w-[7%] text-sm text-zinc-600 dark:text-zinc-400">
                      {lead.nextFollowupDate}
                    </div>
                    <div className="w-[9%] pr-2">
                      <Select
                        value={leadStatusOptions.find((s) => s.name === lead.leadStatus)?.id || ''}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className="text-xs"
                      >
                        <option value="">Change...</option>
                        {leadStatusOptions.map((status) => (
                          <option key={status.id} value={status.id}>
                            {status.name}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div className="w-[6%] px-2 flex items-center justify-center">
                      <Button color="dark/zinc" onClick={() => handleViewLead(lead)} className="text-xs">
                        View Lead
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Pagination Footer */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      {/* Add Lead Modal */}
      <AddLeadModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        addForm={addForm}
        onFormChange={setAddForm}
        onSubmit={handleAddLeadSubmit}
        onAddContactClick={handleAddContactClick}
        onRemoveContact={handleRemoveContact}
        onPartnerToggle={handlePartnerToggle}
      />

      {/* Add Contact Modal */}
      <AddContactModal
        isOpen={activeModal === 'addContact'}
        onClose={() => setActiveModal('add')}
        contactForm={contactForm}
        onFormChange={setContactForm}
        onSubmit={handleAddContactToLead}
      />

      {/* View Lead Modal */}
      <ViewLeadModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        selectedLead={selectedLead}
        getStatusColor={getStatusColor}
      />
    </div>
  )
}
