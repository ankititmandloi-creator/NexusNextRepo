'use client'

import { useState } from 'react'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { PlusIcon } from '@heroicons/react/16/solid'
import AddTncAlert from './components/AddTncAlert.jsx'
import ViewTncAlert from './components/ViewTncAlert.jsx'
import EditTncAlert from './components/EditTncAlert.jsx'
import DeleteTncAlert from './components/DeleteTncAlert.jsx'
import { initialTermsAndConditions, ITEMS_PER_PAGE } from './services/termsAndConditionsService'

export default function TermsAndConditionsPage() {
  const [tncList, setTncList] = useState(initialTermsAndConditions)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedTnc, setSelectedTnc] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(tncList.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentTnc = tncList.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (tnc) => {
    setSelectedTnc(tnc)
    setActiveModal('view')
  }

  const handleEdit = (tnc) => {
    setSelectedTnc(tnc)
    setActiveModal('edit')
  }

  const handleDelete = (tnc) => {
    setSelectedTnc(tnc)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedTnc(null)
  }

  const handleAddTnc = (formData) => {
    const newId = tncList.length > 0 ? Math.max(...tncList.map((t) => t.id)) + 1 : 1
    const newTnc = { id: newId, ...formData }
    setTncList((prevTnc) => [...prevTnc, newTnc])
  }

  const handleSaveEdit = (id, formData) => {
    setTncList((prevTnc) => prevTnc.map((tnc) => (tnc.id === id ? { ...tnc, ...formData } : tnc)))
  }

  const handleConfirmDelete = (id) => {
    setTncList((prevTnc) => prevTnc.filter((tnc) => tnc.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Terms And Conditions</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all terms and conditions in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Terms And Condition
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header - Fixed */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[15%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[25%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Tnc Title</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Language</div>
          <div className="w-[25%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Customer Type</div>
          <div className="w-[20%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
        </div>

        {/* Scrollable Table Body */}
        <div
          className="flex-1 overflow-y-auto overflow-x-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar]:h-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-300
          [&::-webkit-scrollbar-thumb]:rounded-full
          dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600"
        >
          {tncList.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                No terms and conditions found. Click "Add Terms And Condition" to create one.
              </div>
            ) : (
              currentTnc.map((tnc, index) => (
                <div
                  key={tnc.id}
                  className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                    index === currentTnc.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <div className="w-[15%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">{tnc.id}</div>
                  <div className="w-[25%] text-sm font-medium text-zinc-950 dark:text-white truncate pr-4">
                    {tnc.tncTitle}
                  </div>
                  <div className="w-[15%] text-sm text-zinc-600 dark:text-zinc-300">{tnc.language}</div>
                  <div className="w-[25%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                    {tnc.customerType}
                  </div>
                  <div className="w-[160px] px-4 flex items-center justify-center">
                    <Actions onView={() => handleView(tnc)} onEdit={() => handleEdit(tnc)} onDelete={() => handleDelete(tnc)} />
                  </div>
                </div>
              ))
            )}
        </div>

        {/* Pagination Footer */}
        <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>

      {/* ALERT MODALS */}
      <AddTncAlert isOpen={activeModal === 'add'} onClose={closeModal} onAdd={handleAddTnc} />

      <ViewTncAlert isOpen={activeModal === 'view'} onClose={closeModal} tnc={selectedTnc} />

      <EditTncAlert isOpen={activeModal === 'edit'} onClose={closeModal} tnc={selectedTnc} onSave={handleSaveEdit} />

      <DeleteTncAlert isOpen={activeModal === 'delete'} onClose={closeModal} tnc={selectedTnc} onConfirm={handleConfirmDelete} />
    </div>
  )
}
