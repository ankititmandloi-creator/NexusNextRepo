'use client'

import { useState } from 'react'
import { Button } from '@/components/button'
import { Heading } from '@/components/heading'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/components/dropdown'
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/16/solid'
import { initialActivityTypes } from './services/activityTypeApi'
import ActivityTypeFormModal from './components/ActivityTypeFormModal'
import ActivityTypeViewModal from './components/ActivityTypeViewModal'
import ActivityTypeDeleteModal from './components/ActivityTypeDeleteModal'

const ITEMS_PER_PAGE = 10

export default function ActivityTypePage() {
  const [activityTypes, setActivityTypes] = useState(initialActivityTypes)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Form state
  const [formData, setFormData] = useState({
    activityType: '',
    status: 'Active',
  })

  // Calculate pagination
  const totalPages = Math.max(1, Math.ceil(activityTypes.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentActivityTypes = activityTypes.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (activity) => {
    setSelectedActivity(activity)
    setActiveModal('view')
  }

  const handleEdit = (activity) => {
    setSelectedActivity(activity)
    setFormData({
      activityType: activity.activityType,
      status: activity.status,
    })
    setActiveModal('edit')
  }

  const handleDelete = (activity) => {
    setSelectedActivity(activity)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setFormData({
      activityType: '',
      status: 'Active',
    })
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedActivity(null)
    setFormData({
      activityType: '',
      status: 'Active',
    })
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

  // Handle Add Activity
  const handleAddActivity = () => {
    if (!formData.activityType.trim()) {
      alert('Please enter activity type')
      return
    }

    const newActivity = {
      id: `AT${Date.now()}`,
      activityType: formData.activityType,
      status: formData.status,
    }

    setActivityTypes([newActivity, ...activityTypes])
    closeModal()
  }

  // Handle Save Edit
  const handleSaveEdit = () => {
    if (!formData.activityType.trim()) {
      alert('Please enter activity type')
      return
    }

    setActivityTypes((prev) =>
      prev.map((activity) =>
        activity.id === selectedActivity?.id
          ? {
              ...activity,
              activityType: formData.activityType,
              status: formData.status,
            }
          : activity
      )
    )
    closeModal()
  }

  // Handle Confirm Delete
  const handleConfirmDelete = () => {
    setActivityTypes((prev) => prev.filter((activity) => activity.id !== selectedActivity?.id))
    closeModal()
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header - Sticky */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Activity Type</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all activity types in the system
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
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Activity Type
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header - Fixed */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[15%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[50%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Activity Type</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status</div>
          <div className="w-[20%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">
            Actions
          </div>
        </div>

        {/* Scrollable Table Body */}
        <div
          className="flex-1 overflow-y-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar]:h-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-300
          [&::-webkit-scrollbar-thumb]:rounded-full
          dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600"
        >
          {activityTypes.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
              No activity types found.
            </div>
          ) : (
            currentActivityTypes.map((activity, index) => (
              <div
                key={activity.id}
                className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                  index === currentActivityTypes.length - 1 ? 'border-b-0' : ''
                }`}
              >
                <div className="w-[15%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {activity.id}
                </div>
                <div className="w-[50%] text-sm font-medium text-zinc-950 dark:text-white">
                  {activity.activityType}
                </div>
                <div className="w-[15%] text-sm">
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${
                      activity.status === 'Active'
                        ? 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                        : 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
                <div className="w-[160px] px-4 flex items-center justify-center">
                  <Actions
                    onView={() => handleView(activity)}
                    onEdit={() => handleEdit(activity)}
                    onDelete={() => handleDelete(activity)}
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

      <ActivityTypeFormModal
        isOpen={activeModal === 'add' || activeModal === 'edit'}
        onClose={closeModal}
        mode={activeModal}
        formData={formData}
        onFormChange={setFormData}
        onSubmit={activeModal === 'add' ? handleAddActivity : handleSaveEdit}
        selectedActivity={selectedActivity}
      />

      <ActivityTypeViewModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        activity={selectedActivity}
      />

      <ActivityTypeDeleteModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        activity={selectedActivity}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
