'use client'

import { useState } from 'react'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { PlusIcon } from '@heroicons/react/16/solid'
import AddNotificationAlert from './components/AddNotificationAlert.jsx'
import ViewNotificationAlert from './components/ViewNotificationAlert.jsx'
import EditNotificationAlert from './components/EditNotificationAlert.jsx'
import DeleteNotificationAlert from './components/DeleteNotificationAlert.jsx'
import { initialPushNotifications, ITEMS_PER_PAGE } from './services/pushNotificationService'

export default function PushNotificationPage() {
  const [notifications, setNotifications] = useState(initialPushNotifications)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedNotification, setSelectedNotification] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(notifications.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentNotifications = notifications.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (notification) => {
    setSelectedNotification(notification)
    setActiveModal('view')
  }

  const handleEdit = (notification) => {
    setSelectedNotification(notification)
    setActiveModal('edit')
  }

  const handleDelete = (notification) => {
    setSelectedNotification(notification)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedNotification(null)
  }

  const handleAddNotification = (formData) => {
    const newId = notifications.length > 0 ? Math.max(...notifications.map((n) => n.id)) + 1 : 1
    const newNotification = { id: newId, ...formData }
    setNotifications((prevNotifications) => [...prevNotifications, newNotification])
  }

  const handleSaveEdit = (id, formData) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) => (notification.id === id ? { ...notification, ...formData } : notification))
    )
  }

  const handleConfirmDelete = (id) => {
    setNotifications((prevNotifications) => prevNotifications.filter((notification) => notification.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Push Notification</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all push notifications in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Push Notification
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header - Fixed */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[60px] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[80px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Type</div>
          <div className="w-[100px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Page Type</div>
          <div className="w-[150px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Title</div>
          <div className="w-[200px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Description</div>
          <div className="w-[100px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Image</div>
          <div className="w-[180px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Date Time</div>
          <div className="w-[100px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Url</div>
          <div className="w-[120px] text-sm font-medium text-zinc-500 dark:text-zinc-400">User Type</div>
          <div className="w-[140px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Customer Type</div>
          <div className="w-[130px] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status</div>
          <div className="w-[160px] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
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
          {notifications.length === 0 ? (
                <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                  No push notifications found. Click "Add Push Notification" to create one.
                </div>
              ) : (
                currentNotifications.map((notification, index) => (
                  <div
                    key={notification.id}
                    className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                      index === currentNotifications.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    <div className="w-[60px] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {notification.id}
                    </div>
                    <div className="w-[80px] text-sm text-zinc-600 dark:text-zinc-300">{notification.type}</div>
                    <div className="w-[100px] text-sm text-zinc-600 dark:text-zinc-300">{notification.pageType}</div>
                    <div className="w-[150px] text-sm font-medium text-zinc-950 dark:text-white truncate pr-4">
                      {notification.title}
                    </div>
                    <div className="w-[200px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                      {notification.description}
                    </div>
                    <div className="w-[100px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                      {notification.image || '-'}
                    </div>
                    <div className="w-[180px] text-sm text-zinc-600 dark:text-zinc-300">{notification.dateTime}</div>
                    <div className="w-[100px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                      {notification.url ? (
                        <a
                          href={notification.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Link
                        </a>
                      ) : (
                        '-'
                      )}
                    </div>
                    <div className="w-[120px] text-sm text-zinc-600 dark:text-zinc-300">{notification.userType}</div>
                    <div className="w-[140px] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                      {notification.customerType}
                    </div>
                    <div className="w-[130px] text-sm">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                          notification.status === 'Delivered'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : notification.status === 'Failed'
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}
                      >
                        {notification.status}
                      </span>
                    </div>
                    <div className="w-[160px] px-4 flex items-center justify-center">
                      <Actions
                        onView={() => handleView(notification)}
                        onEdit={() => handleEdit(notification)}
                        onDelete={() => handleDelete(notification)}
                      />
                    </div>
                  </div>
                ))
              )}
        </div>

        {/* Pagination Footer */}
        <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>

      {/* ALERT MODALS */}
      <AddNotificationAlert isOpen={activeModal === 'add'} onClose={closeModal} onAdd={handleAddNotification} />

      <ViewNotificationAlert isOpen={activeModal === 'view'} onClose={closeModal} notification={selectedNotification} />

      <EditNotificationAlert
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        notification={selectedNotification}
        onSave={handleSaveEdit}
      />

      <DeleteNotificationAlert
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        notification={selectedNotification}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
