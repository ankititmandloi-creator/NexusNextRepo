'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/button'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import { rewardHierarchy, slugifyLabel } from './services/primaryCategoryApi.js'
import PrimaryCategoryFormModal from './components/PrimaryCategoryFormModal.jsx'
import PrimaryCategoryViewModal from './components/PrimaryCategoryViewModal.jsx'
import PrimaryCategoryDeleteModal from './components/PrimaryCategoryDeleteModal.jsx'
import { createPrimaryCategory, updatePrimaryCategory, deletePrimaryCategory } from './services/primaryCategoryApi.js'

const ITEMS_PER_PAGE = 10

export default function RewardPrimaryCategoryPage() {
  const [categories, setCategories] = useState(rewardHierarchy)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Form states
  const [categoryName, setCategoryName] = useState('')
  const [categoryImage, setCategoryImage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(categories.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [categories, currentPage])

  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return categories.slice(start, start + ITEMS_PER_PAGE)
  }, [categories, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedCategory(payload ?? null)
    if (type === 'add') {
      setCategoryName('')
      setCategoryImage('')
    } else if (type === 'edit' && payload) {
      setCategoryName(payload.name)
      setCategoryImage(payload.image)
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedCategory(null)
    setCategoryName('')
    setCategoryImage('')
    setIsSubmitting(false)
  }

  const handleAddCategory = async () => {
    const trimmedName = categoryName.trim()
    if (!trimmedName) return

    setIsSubmitting(true)

    try {
      const newCategory = await createPrimaryCategory({
        name: trimmedName,
        slug: slugifyLabel(trimmedName),
        image: categoryImage || '/rewards/default-category.jpg',
      })

      setCategories((prev) => [...prev, newCategory])
      closeModal()
    } catch (error) {
      console.error('Error creating primary category:', error)
      setIsSubmitting(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!selectedCategory || !categoryName.trim()) return

    setIsSubmitting(true)

    try {
      await updatePrimaryCategory(selectedCategory.id, {
        name: categoryName,
        slug: slugifyLabel(categoryName),
        image: categoryImage || selectedCategory.image,
      })

      setCategories((prev) =>
        prev.map((category) =>
          category.id === selectedCategory.id
            ? {
              ...category,
              name: categoryName,
              slug: slugifyLabel(categoryName),
              image: categoryImage || category.image,
            }
            : category
        )
      )
      closeModal()
    } catch (error) {
      console.error('Error updating primary category:', error)
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedCategory) return

    setIsSubmitting(true)

    try {
      await deletePrimaryCategory(selectedCategory.id)
      setCategories((prev) => prev.filter((category) => category.id !== selectedCategory.id))
      closeModal()
    } catch (error) {
      console.error('Error deleting primary category:', error)
      setIsSubmitting(false)
    }
  }

  const handleFormChange = (field, value) => {
    if (field === 'categoryName') setCategoryName(value)
    else if (field === 'categoryImage') setCategoryImage(value)
  }

  const tableRows = paginatedCategories.map((category) => ({
    id: category.id,
    categoryName: category.name,
    image: category.image,
    baseOverview: `${category.baseCategories.length} Base Categories`,
    navigator: (
      <Button
        href={`/reward-manager/rewards/base-category?primary=${category.slug}`}
        color="zinc"
        className="text-xs px-3 py-1.5 h-8 whitespace-nowrap"
      >
        View Base
      </Button>
    ),
    raw: category,
  }))

  const totalPages = Math.max(1, Math.ceil(categories.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      <Header
        title={
          <>
            Reward Manager &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Primary Categories</span>
          </>
        }
        subtitle="Manage primary reward categories"
        addLabel="Add Primary Category"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      <CommonTable
        data={tableRows}
        emptyMessage="No primary categories found. Use 'Add Primary Category' to create one."
        minWidth="1200px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '100px' },
          { key: 'categoryName', label: 'Primary Category Name', width: '300px', align: 'left' },
          { key: 'image', label: 'Primary Category Image', width: '220px', align: 'left' },
          { key: 'baseOverview', label: 'Base Categories', width: '200px', align: 'left' },
          { key: 'navigator', label: 'Navigate', width: '140px' },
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

      <PrimaryCategoryFormModal
        isOpen={activeModal === 'add' || activeModal === 'edit'}
        onClose={closeModal}
        mode={activeModal}
        formData={{
          categoryName,
          categoryImage,
        }}
        onFormChange={handleFormChange}
        onSubmit={activeModal === 'add' ? handleAddCategory : handleSaveEdit}
        isSubmitting={isSubmitting}
      />

      <PrimaryCategoryViewModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        category={selectedCategory}
      />

      <PrimaryCategoryDeleteModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        category={selectedCategory}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
