'use client'

import { useState } from 'react'
import { Heading } from '@/components/heading'
import { Button } from '@/components/button'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import { PlusIcon } from '@heroicons/react/16/solid'
import AddBannerAlert from './components/AddBannerAlert.jsx'
import ViewBannerAlert from './components/ViewBannerAlert.jsx'
import EditBannerAlert from './components/EditBannerAlert.jsx'
import DeleteBannerAlert from './components/DeleteBannerAlert.jsx'
import { initialBannerInfo, ITEMS_PER_PAGE } from './services/bannerInfoService'

export default function BannerInfoPage() {
  const [banners, setBanners] = useState(initialBannerInfo)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedBanner, setSelectedBanner] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(banners.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentBanners = banners.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (banner) => {
    setSelectedBanner(banner)
    setActiveModal('view')
  }

  const handleEdit = (banner) => {
    setSelectedBanner(banner)
    setActiveModal('edit')
  }

  const handleDelete = (banner) => {
    setSelectedBanner(banner)
    setActiveModal('delete')
  }

  const handleAddClick = () => {
    setActiveModal('add')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedBanner(null)
  }

  const handleAddBanner = (formData) => {
    const newId = banners.length > 0 ? Math.max(...banners.map((b) => b.id)) + 1 : 1
    const newBanner = { id: newId, ...formData }
    setBanners((prevBanners) => [...prevBanners, newBanner])
  }

  const handleSaveEdit = (id, formData) => {
    setBanners((prevBanners) => prevBanners.map((banner) => (banner.id === id ? { ...banner, ...formData } : banner)))
  }

  const handleConfirmDelete = (id) => {
    setBanners((prevBanners) => prevBanners.filter((banner) => banner.id !== id))
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Banner Info</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all banner information in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button color="dark/zinc" onClick={handleAddClick}>
              <PlusIcon />
              Add Banner
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header - Fixed */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[8%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Banner Title</div>
          <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Language</div>
          <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Banner Type</div>
          <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Banner Link</div>
          <div className="w-[10%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Attachment</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Customer Type</div>
          <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Employee</div>
          <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Actions</div>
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
          {banners.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                No banners found. Click "Add Banner" to create one.
              </div>
            ) : (
              currentBanners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                    index === currentBanners.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <div className="w-[8%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">{banner.id}</div>
                  <div className="w-[15%] text-sm font-medium text-zinc-950 dark:text-white truncate pr-4">
                    {banner.bannerTitle}
                  </div>
                  <div className="w-[8%] text-sm text-zinc-600 dark:text-zinc-300">{banner.language}</div>
                  <div className="w-[12%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">{banner.bannerType}</div>
                  <div className="w-[12%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                    {banner.bannerLink ? (
                      <a
                        href={banner.bannerLink}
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
                  <div className="w-[10%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                    {banner.bannerAttachment}
                  </div>
                  <div className="w-[15%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                    {banner.customerType.join(' ')}
                  </div>
                  <div className="w-[12%] text-sm text-zinc-600 dark:text-zinc-300 truncate pr-4">
                    {banner.employeeDesignation.length > 0 ? banner.employeeDesignation.join(' ') : '-'}
                  </div>
                  <div className="w-[160px] px-4 flex items-center justify-center">
                    <Actions onView={() => handleView(banner)} onEdit={() => handleEdit(banner)} onDelete={() => handleDelete(banner)} />
                  </div>
                </div>
              ))
            )}
        </div>

        {/* Pagination Footer */}
        <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>

      {/* ALERT MODALS */}
      <AddBannerAlert isOpen={activeModal === 'add'} onClose={closeModal} onAdd={handleAddBanner} />

      <ViewBannerAlert isOpen={activeModal === 'view'} onClose={closeModal} banner={selectedBanner} />

      <EditBannerAlert isOpen={activeModal === 'edit'} onClose={closeModal} banner={selectedBanner} onSave={handleSaveEdit} />

      <DeleteBannerAlert isOpen={activeModal === 'delete'} onClose={closeModal} banner={selectedBanner} onConfirm={handleConfirmDelete} />
    </div>
  )
}
