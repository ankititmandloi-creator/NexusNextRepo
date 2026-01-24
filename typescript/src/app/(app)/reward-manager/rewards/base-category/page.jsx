'use client'

import { useEffect, useMemo, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/button'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import { rewardHierarchy, slugifyLabel } from '../primary-category/services/primaryCategoryApi.js'
import BaseCategoryFormModal from './components/BaseCategoryFormModal.jsx'
import BaseCategoryViewModal from './components/BaseCategoryViewModal.jsx'
import BaseCategoryDeleteModal from './components/BaseCategoryDeleteModal.jsx'
import { createBaseCategory, updateBaseCategory, deleteBaseCategory } from './services/baseCategoryApi.js'

const ITEMS_PER_PAGE = 10

export const dynamic = 'force-dynamic'

function RewardBaseCategoryContent() {
  const searchParams = useSearchParams()
  const primarySlug = searchParams.get('primary')

  // Get all base categories from all primary categories
  const allBaseCategories = useMemo(() => {
    const bases = []
    rewardHierarchy.forEach((primary) => {
      primary.baseCategories.forEach((base) => {
        bases.push(base)
      })
    })
    return bases
  }, [])

  const [baseCategories, setBaseCategories] = useState(allBaseCategories)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedBase, setSelectedBase] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Form states
  const [primaryCategory, setPrimaryCategory] = useState('')
  const [baseCategoryName, setBaseCategoryName] = useState('')
  const [baseCategoryImage, setBaseCategoryImage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Filter by primary category if specified
  const filteredCategories = useMemo(() => {
    if (!primarySlug) return baseCategories
    return baseCategories.filter((base) => {
      const primary = rewardHierarchy.find((p) => p.slug === primarySlug)
      return primary && base.primaryCategoryId === primary.id
    })
  }, [baseCategories, primarySlug])

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredCategories.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [filteredCategories, currentPage])

  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredCategories.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredCategories, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedBase(payload ?? null)
    if (type === 'add') {
      setPrimaryCategory('')
      setBaseCategoryName('')
      setBaseCategoryImage('')
    } else if (type === 'edit' && payload) {
      setPrimaryCategory(payload.primaryCategoryId)
      setBaseCategoryName(payload.name)
      setBaseCategoryImage(payload.image)
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedBase(null)
    setPrimaryCategory('')
    setBaseCategoryName('')
    setBaseCategoryImage('')
    setIsSubmitting(false)
  }

  const handleAddBaseCategory = async () => {
    const trimmedName = baseCategoryName.trim()
    if (!trimmedName || !primaryCategory) return

    const primary = rewardHierarchy.find((p) => p.id === primaryCategory)
    if (!primary) return

    setIsSubmitting(true)

    try {
      const newBase = await createBaseCategory({
        name: trimmedName,
        slug: slugifyLabel(trimmedName),
        primaryCategoryId: primary.id,
        primaryCategoryName: primary.name,
        image: baseCategoryImage || '/rewards/default-base.jpg',
      })

      setBaseCategories((prev) => [...prev, newBase])
      closeModal()
    } catch (error) {
      console.error('Error creating base category:', error)
      setIsSubmitting(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!selectedBase || !baseCategoryName.trim()) return

    const primary = rewardHierarchy.find((p) => p.id === primaryCategory)

    setIsSubmitting(true)

    try {
      await updateBaseCategory(selectedBase.id, {
        name: baseCategoryName,
        slug: slugifyLabel(baseCategoryName),
        primaryCategoryId: primary?.id || selectedBase.primaryCategoryId,
        primaryCategoryName: primary?.name || selectedBase.primaryCategoryName,
        image: baseCategoryImage || selectedBase.image,
      })

      setBaseCategories((prev) =>
        prev.map((base) =>
          base.id === selectedBase.id
            ? {
              ...base,
              name: baseCategoryName,
              slug: slugifyLabel(baseCategoryName),
              primaryCategoryId: primary?.id || base.primaryCategoryId,
              primaryCategoryName: primary?.name || base.primaryCategoryName,
              image: baseCategoryImage || base.image,
            }
            : base
        )
      )
      closeModal()
    } catch (error) {
      console.error('Error updating base category:', error)
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedBase) return

    setIsSubmitting(true)

    try {
      await deleteBaseCategory(selectedBase.id)
      setBaseCategories((prev) => prev.filter((base) => base.id !== selectedBase.id))
      closeModal()
    } catch (error) {
      console.error('Error deleting base category:', error)
      setIsSubmitting(false)
    }
  }

  const handleFormChange = (field, value) => {
    if (field === 'primaryCategory') setPrimaryCategory(value)
    else if (field === 'baseCategoryName') setBaseCategoryName(value)
    else if (field === 'baseCategoryImage') setBaseCategoryImage(value)
  }

  const tableRows = paginatedCategories.map((base) => ({
    id: base.id,
    primaryCategory: base.primaryCategoryName,
    baseCategoryName: base.name,
    image: base.image,
    productsCount: `${base.products.length} Products`,
    navigator: (
      <Button
        href={`/reward-manager/rewards/products?base=${base.slug}`}
        color="zinc"
        className="text-xs px-3 py-1.5 h-8 whitespace-nowrap"
      >
        View Products
      </Button>
    ),
    raw: base,
  }))

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      <Header
        title={
          <>
            Reward Manager &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Base Categories</span>
          </>
        }
        subtitle="Manage base reward categories"
        addLabel="Add Base Category"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      <CommonTable
        data={tableRows}
        emptyMessage="No base categories found. Use 'Add Base Category' to create one."
        minWidth="1300px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '100px' },
          { key: 'primaryCategory', label: 'Primary Category', width: '200px', align: 'left' },
          { key: 'baseCategoryName', label: 'Base Category Name', width: '250px', align: 'left' },
          { key: 'image', label: 'Base Category Image', width: '200px', align: 'left' },
          { key: 'productsCount', label: 'Products', width: '150px', align: 'left' },
          { key: 'navigator', label: 'Navigate', width: '150px' },
        ]}
        renderActions={(row) => (
          <Actions
            onView={() => openModal('view', row.raw)}
            onEdit={() => openModal('edit', row.raw)}
            onDelete={() => openModal('delete', row.raw)}
          />
        )}
        pagination={
          <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        }
      />

      <BaseCategoryFormModal
        isOpen={activeModal === 'add' || activeModal === 'edit'}
        onClose={closeModal}
        mode={activeModal}
        primaryCategories={rewardHierarchy}
        formData={{
          primaryCategory,
          baseCategoryName,
          baseCategoryImage,
        }}
        onFormChange={handleFormChange}
        onSubmit={activeModal === 'add' ? handleAddBaseCategory : handleSaveEdit}
        isSubmitting={isSubmitting}
      />

      <BaseCategoryViewModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        baseCategory={selectedBase}
      />

      <BaseCategoryDeleteModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        baseCategory={selectedBase}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}

export default function RewardBaseCategoryPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RewardBaseCategoryContent />
    </Suspense>
  )
}
