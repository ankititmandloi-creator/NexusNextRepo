'use client'

import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/16/solid'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { initialTickets } from './services/ticketService'
import AddTicketAlert from './components/AddTicketAlert'
import ViewTicketAlert from './components/ViewTicketAlert'
import EditTicketAlert from './components/EditTicketAlert'
import DeleteTicketAlert from './components/DeleteTicketAlert'

const ITEMS_PER_PAGE = 10

export default function TicketPage() {
  const [tickets, setTickets] = useState(initialTickets)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(tickets.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentTickets = tickets.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (ticket) => {
    setSelectedTicket(ticket)
    setActiveModal('view')
  }

  const handleEdit = (ticket) => {
    setSelectedTicket(ticket)
    setActiveModal('edit')
  }

  const handleDelete = (ticket) => {
    setSelectedTicket(ticket)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedTicket(null)
  }

  const handleAddTicket = (formData) => {
    const newId = tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1
    const ticketId = `TKT-${String(newId).padStart(3, '0')}`
    const today = new Date().toISOString().split('T')[0]
    
    const newTicket = {
      id: newId,
      ticketId,
      createdDate: today,
      ...formData,
    }
    setTickets((prevTickets) => [...prevTickets, newTicket])
  }

  const handleSaveEdit = (id, formData) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === id ? { ...ticket, ...formData } : ticket
      )
    )
  }

  const handleConfirmDelete = (id) => {
    setTickets((prevTickets) => prevTickets.filter((ticket) => ticket.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Tickets</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all support tickets in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Create Ticket
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[10%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">Ticket ID</div>
          <div className="w-[25%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Subject</div>
          <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status</div>
          <div className="w-[18%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Tag</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Assigned To</div>
          <div className="w-[10%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Created Date</div>
          <div className="w-[10%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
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
          {tickets.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
              No tickets found. Click "Create Ticket" to create one.
            </div>
          ) : (
            currentTickets.map((ticket, index) => (
              <div
                key={ticket.id}
                className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                  index === currentTickets.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <div className="w-[10%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums font-medium">
                  {ticket.ticketId}
                </div>
                <div className="w-[25%] text-sm font-medium text-zinc-950 dark:text-white truncate pr-4">
                  {ticket.subject}
                </div>
                <div className="w-[12%] text-sm">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                    ticket.status === 'Open' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    ticket.status === 'In progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
                <div className="w-[18%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                  {ticket.tag}
                </div>
                <div className="w-[15%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                  {ticket.assignedTo}
                </div>
                <div className="w-[10%] text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {ticket.createdDate}
                </div>
                <div className="w-[160px] px-4 flex items-center justify-center">
                  <Actions
                    onView={() => handleView(ticket)}
                    onEdit={() => handleEdit(ticket)}
                    onDelete={() => handleDelete(ticket)}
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
      <AddTicketAlert
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        onAdd={handleAddTicket}
      />

      <ViewTicketAlert
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        ticket={selectedTicket}
      />

      <EditTicketAlert
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        ticket={selectedTicket}
        onSave={handleSaveEdit}
      />

      <DeleteTicketAlert
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        ticket={selectedTicket}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
