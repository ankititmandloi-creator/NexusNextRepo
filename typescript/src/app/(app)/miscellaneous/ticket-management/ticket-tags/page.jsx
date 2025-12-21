'use client'

import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/16/solid'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { initialTicketTags, assignToOptions } from './services/ticketTagService'
import AddTagAlert from './components/AddTagAlert'
import ViewTagAlert from './components/ViewTagAlert'
import EditTagAlert from './components/EditTagAlert'
import DeleteTagAlert from './components/DeleteTagAlert'

const ITEMS_PER_PAGE = 10

export default function TicketTagsPage() {
  const [tags, setTags] = useState(initialTicketTags)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedTag, setSelectedTag] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(tags.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentTags = tags.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (tag) => {
    setSelectedTag(tag)
    setActiveModal('view')
  }

  const handleEdit = (tag) => {
    setSelectedTag(tag)
    setActiveModal('edit')
  }

  const handleDelete = (tag) => {
    setSelectedTag(tag)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedTag(null)
  }

  const handleAddTag = (formData) => {
    const newId = tags.length > 0 ? Math.max(...tags.map(t => t.id)) + 1 : 1
    const newTag = { id: newId, ...formData }
    setTags((prevTags) => [...prevTags, newTag])
  }

  const handleSaveEdit = (id, formData) => {
    setTags((prevTags) =>
      prevTags.map((tag) =>
        tag.id === id ? { ...tag, ...formData } : tag
      )
    )
  }

  const handleConfirmDelete = (id) => {
    setTags((prevTags) => prevTags.filter((tag) => tag.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Ticket Tags</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all ticket tags in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Ticket Tag
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[10%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[40%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Name</div>
          <div className="w-[30%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Assign To</div>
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
          {tags.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
              No ticket tags found. Click "Add Ticket Tag" to create one.
            </div>
          ) : (
            currentTags.map((tag, index) => (
              <div
                key={tag.id}
                className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                  index === currentTags.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <div className="w-[10%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {tag.id}
                </div>
                <div className="w-[40%] text-sm font-medium text-zinc-950 dark:text-white">
                  {tag.name}
                </div>
                <div className="w-[30%] text-sm text-zinc-600 dark:text-zinc-300">
                  {tag.assignTo}
                </div>
                <div className="w-[160px] px-4 flex items-center justify-center">
                  <Actions
                    onView={() => handleView(tag)}
                    onEdit={() => handleEdit(tag)}
                    onDelete={() => handleDelete(tag)}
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
      <AddTagAlert
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        onAdd={handleAddTag}
      />

      <ViewTagAlert
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        tag={selectedTag}
      />

      <EditTagAlert
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        tag={selectedTag}
        onSave={handleSaveEdit}
      />

      <DeleteTagAlert
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        tag={selectedTag}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
