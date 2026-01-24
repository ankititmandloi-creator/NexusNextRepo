'use client'

import { useEffect, useMemo, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/button'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import { rewardHierarchy, REWARD_TYPE_OPTIONS } from '../primary-category/services/primaryCategoryApi.js'
import ProductFormModal from './components/ProductFormModal.jsx'
import ProductViewModal from './components/ProductViewModal.jsx'
import ProductDeleteModal from './components/ProductDeleteModal.jsx'
import { createProduct, updateProduct, deleteProduct } from './services/productApi.js'

const ITEMS_PER_PAGE = 10

export const dynamic = 'force-dynamic'

function RewardProductsContent() {
  const searchParams = useSearchParams()
  const baseSlug = searchParams.get('base')

  // Get all products from all base categories
  const allProducts = useMemo(() => {
    const products = []
    rewardHierarchy.forEach((primary) => {
      primary.baseCategories.forEach((base) => {
        base.products.forEach((product) => {
          products.push(product)
        })
      })
    })
    return products
  }, [])

  const [products, setProducts] = useState(allProducts)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Form states
  const [baseCategory, setBaseCategory] = useState('')
  const [productName, setProductName] = useState('')
  const [code, setCode] = useState('')
  const [hsn, setHsn] = useState('')
  const [basePrice, setBasePrice] = useState('')
  const [listPrice, setListPrice] = useState('')
  const [mrp, setMrp] = useState('')
  const [tax, setTax] = useState('')
  const [points, setPoints] = useState('')
  const [details, setDetails] = useState('')
  const [image, setImage] = useState('')
  const [rewardType, setRewardType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Filter by base category if specified
  const filteredProducts = useMemo(() => {
    if (!baseSlug) return products
    return products.filter((product) => {
      return product.baseCategory
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') === baseSlug
    })
  }, [products, baseSlug])

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [filteredProducts, currentPage])

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedProduct(payload ?? null)
    if (type === 'add') {
      setBaseCategory('')
      setProductName('')
      setCode('')
      setHsn('')
      setBasePrice('')
      setListPrice('')
      setMrp('')
      setTax('')
      setPoints('')
      setDetails('')
      setImage('')
      setRewardType('')
    } else if (type === 'edit' && payload) {
      setBaseCategory(payload.baseCategory)
      setProductName(payload.name)
      setCode(payload.code)
      setHsn(payload.hsn)
      setBasePrice(payload.basePrice)
      setListPrice(payload.listPrice)
      setMrp(payload.mrp)
      setTax(payload.tax)
      setPoints(payload.points)
      setDetails(payload.details)
      setImage(payload.image)
      setRewardType(payload.rewardType)
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedProduct(null)
    setBaseCategory('')
    setProductName('')
    setCode('')
    setHsn('')
    setBasePrice('')
    setListPrice('')
    setMrp('')
    setTax('')
    setPoints('')
    setDetails('')
    setImage('')
    setRewardType('')
    setIsSubmitting(false)
  }

  const handleAddProduct = async () => {
    const trimmedName = productName.trim()
    if (!trimmedName || !baseCategory) return

    setIsSubmitting(true)

    try {
      const newProduct = await createProduct({
        name: trimmedName,
        baseCategory: baseCategory,
        code: code || '',
        hsn: hsn || '',
        basePrice: basePrice || '0',
        listPrice: listPrice || '0',
        mrp: mrp || '0',
        tax: tax || '0',
        points: points || '0',
        details: details || '',
        image: image || '/rewards/default-product.jpg',
        rewardType: rewardType || 'Gift',
      })

      setProducts((prev) => [...prev, newProduct])
      closeModal()
    } catch (error) {
      console.error('Error creating product:', error)
      setIsSubmitting(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!selectedProduct || !productName.trim()) return

    setIsSubmitting(true)

    try {
      await updateProduct(selectedProduct.id, {
        name: productName,
        baseCategory: baseCategory || selectedProduct.baseCategory,
        code: code || selectedProduct.code,
        hsn: hsn || selectedProduct.hsn,
        basePrice: basePrice || selectedProduct.basePrice,
        listPrice: listPrice || selectedProduct.listPrice,
        mrp: mrp || selectedProduct.mrp,
        tax: tax || selectedProduct.tax,
        points: points || selectedProduct.points,
        details: details || selectedProduct.details,
        image: image || selectedProduct.image,
        rewardType: rewardType || selectedProduct.rewardType,
      })

      setProducts((prev) =>
        prev.map((product) =>
          product.id === selectedProduct.id
            ? {
              ...product,
              name: productName,
              baseCategory: baseCategory || product.baseCategory,
              code: code || product.code,
              hsn: hsn || product.hsn,
              basePrice: basePrice || product.basePrice,
              listPrice: listPrice || product.listPrice,
              mrp: mrp || product.mrp,
              tax: tax || product.tax,
              points: points || product.points,
              details: details || product.details,
              image: image || product.image,
              rewardType: rewardType || product.rewardType,
            }
            : product
        )
      )
      closeModal()
    } catch (error) {
      console.error('Error updating product:', error)
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedProduct) return

    setIsSubmitting(true)

    try {
      await deleteProduct(selectedProduct.id)
      setProducts((prev) => prev.filter((product) => product.id !== selectedProduct.id))
      closeModal()
    } catch (error) {
      console.error('Error deleting product:', error)
      setIsSubmitting(false)
    }
  }

  const handleFormChange = (field, value) => {
    if (field === 'baseCategory') setBaseCategory(value)
    else if (field === 'productName') setProductName(value)
    else if (field === 'code') setCode(value)
    else if (field === 'hsn') setHsn(value)
    else if (field === 'basePrice') setBasePrice(value)
    else if (field === 'listPrice') setListPrice(value)
    else if (field === 'mrp') setMrp(value)
    else if (field === 'tax') setTax(value)
    else if (field === 'points') setPoints(value)
    else if (field === 'details') setDetails(value)
    else if (field === 'image') setImage(value)
    else if (field === 'rewardType') setRewardType(value)
  }

  const tableRows = paginatedProducts.map((product) => ({
    id: product.id,
    name: product.name,
    baseCategory: product.baseCategory,
    code: product.code,
    basePrice: `₹${product.basePrice}`,
    mrp: `₹${product.mrp}`,
    tax: `${product.tax}%`,
    points: product.points,
    image: product.image,
    rewardType: product.rewardType,
    raw: product,
  }))

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))

  // Prepare base category options for dropdown
  const baseCategoryOptions = []
  rewardHierarchy.forEach((primary) => {
    primary.baseCategories.forEach((base) => {
      baseCategoryOptions.push(base.name)
    })
  })

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      <Header
        title={
          <>
            Reward Manager &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Products</span>
          </>
        }
        subtitle="Manage reward products"
        addLabel="Add Product"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      <CommonTable
        data={tableRows}
        emptyMessage="No products found. Use 'Add Product' to create one."
        minWidth="1500px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '100px' },
          { key: 'name', label: 'Name', width: '200px', flexible: true, align: 'left' },
          { key: 'baseCategory', label: 'Base Category', width: '150px', flexible: true, align: 'left' },
          { key: 'code', label: 'Code', width: '100px', align: 'left' },
          { key: 'basePrice', label: 'Base Price', width: '100px' },
          { key: 'mrp', label: 'MRP', width: '100px' },
          { key: 'tax', label: 'Tax', width: '80px' },
          { key: 'points', label: 'Points', width: '90px' },
          { key: 'image', label: 'Image', width: '100px' },
          { key: 'rewardType', label: 'Reward Type', width: '130px', align: 'left' },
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

      <ProductFormModal
        isOpen={activeModal === 'add' || activeModal === 'edit'}
        onClose={closeModal}
        mode={activeModal}
        baseCategoryOptions={baseCategoryOptions}
        rewardTypeOptions={REWARD_TYPE_OPTIONS}
        formData={{
          baseCategory,
          productName,
          code,
          hsn,
          basePrice,
          listPrice,
          mrp,
          tax,
          points,
          details,
          image,
          rewardType,
        }}
        onFormChange={handleFormChange}
        onSubmit={activeModal === 'add' ? handleAddProduct : handleSaveEdit}
        isSubmitting={isSubmitting}
      />

      <ProductViewModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        product={selectedProduct}
      />

      <ProductDeleteModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        product={selectedProduct}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}

export default function RewardProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RewardProductsContent />
    </Suspense>
  )
}
