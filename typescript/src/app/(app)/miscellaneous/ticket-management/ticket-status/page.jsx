'use client'

import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/16/solid'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { initialTicketStatuses } from './services/ticketStatusService'
import AddStatusAlert from './components/AddStatusAlert'
import ViewStatusAlert from './components/ViewStatusAlert'
import EditStatusAlert from './components/EditStatusAlert'
import DeleteStatusAlert from './components/DeleteStatusAlert'

const ITEMS_PER_PAGE = 10

export default function TicketStatusPage() {
  const [statuses, setStatuses] = useState(initialTicketStatuses)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(statuses.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentStatuses = statuses.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (status) => {
    setSelectedStatus(status)
    setActiveModal('view')
  }

  const handleEdit = (status) => {
    setSelectedStatus(status)
    setActiveModal('edit')
  }

  const handleDelete = (status) => {
    setSelectedStatus(status)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedStatus(null)
  }

  const handleAddStatus = (name) => {
    const newId = statuses.length > 0 ? Math.max(...statuses.map(s => s.id)) + 1 : 1
    const newStatus = { id: newId, name }
    setStatuses((prevStatuses) => [...prevStatuses, newStatus])
  }

  const handleSaveEdit = (id, newName) => {
    setStatuses((prevStatuses) =>
      prevStatuses.map((status) =>
        status.id === id ? { ...status, name: newName } : status
      )
    )
  }

  const handleConfirmDelete = (id) => {
    setStatuses((prevStatuses) => prevStatuses.filter((status) => status.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Ticket Status</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all ticket statuses in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Status
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[15%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[55%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status Name</div>
          <div className="w-[30%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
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
          {statuses.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
              No ticket statuses found. Click "Add Status" to create one.
            </div>
          ) : (
            currentStatuses.map((status, index) => (
              <div
                key={status.id}
                className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                  index === currentStatuses.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <div className="w-[15%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {status.id}
                </div>
                <div className="w-[55%] text-sm font-medium text-zinc-950 dark:text-white">
                  {status.name}
                </div>
                <div className="w-[160px] px-4 flex items-center justify-center">
                  <Actions
                    onView={() => handleView(status)}
                    onEdit={() => handleEdit(status)}
                    onDelete={() => handleDelete(status)}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Footer */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      {/* ALERT MODALS */}
      <AddStatusAlert
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        onAdd={handleAddStatus}
      />

      <ViewStatusAlert
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        status={selectedStatus}
      />

      <EditStatusAlert
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        status={selectedStatus}
        onSave={handleSaveEdit}
      />

      <DeleteStatusAlert
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        status={selectedStatus}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
