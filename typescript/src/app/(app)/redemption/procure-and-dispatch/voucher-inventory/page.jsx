// @ts-nocheck
'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import AddVoucherModal from './components/AddVoucherModal.jsx'
import ViewVoucherModal from './components/ViewVoucherModal.jsx'
import EditVoucherModal from './components/EditVoucherModal.jsx'
import DeleteVoucherModal from './components/DeleteVoucherModal.jsx'
import { voucherInventoryData } from './services/voucherInventoryService'

const ITEMS_PER_PAGE = 10

export default function VoucherInventoryPage() {
  const [inventory, setInventory] = useState(voucherInventoryData)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Form states
  const [product, setProduct] = useState('')
  const [code, setCode] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [status, setStatus] = useState('')
  const [referenceNumber, setReferenceNumber] = useState('')
  const [uploadedBy, setUploadedBy] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(inventory.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [inventory, currentPage])

  const paginatedInventory = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return inventory.slice(start, start + ITEMS_PER_PAGE)
  }, [inventory, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedItem(payload ?? null)
    if (type === 'add') {
      setProduct('')
      setCode('')
      setPurchaseDate('')
      setExpiryDate('')
      setStatus('')
      setReferenceNumber('')
      setUploadedBy('')
    } else if (type === 'edit' && payload) {
      setProduct(payload.product)
      setCode(payload.code)
      setPurchaseDate(payload.purchaseDate)
      setExpiryDate(payload.expiryDate)
      setStatus(payload.status)
      setReferenceNumber(payload.referenceNumber || '')
      setUploadedBy(payload.uploadedBy || '')
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedItem(null)
    setProduct('')
    setCode('')
    setPurchaseDate('')
    setExpiryDate('')
    setStatus('')
    setReferenceNumber('')
    setUploadedBy('')
    setIsSubmitting(false)
  }

  const handleAddItem = async () => {
    if (!product || !code || !purchaseDate || !expiryDate || !status) return

    setIsSubmitting(true)

    setTimeout(() => {
      const newItem = {
        id: `VI-${String(inventory.length + 1).padStart(3, '0')}`,
        product,
        code,
        purchaseDate,
        expiryDate,
        status,
        referenceNumber: referenceNumber || undefined,
        uploadedBy: uploadedBy || undefined,
      }

      setInventory((prev) => [...prev, newItem])
      setIsSubmitting(false)
      closeModal()
    }, 300)
  }

  const handleSaveEdit = async () => {
    if (!selectedItem || !product || !code || !purchaseDate || !expiryDate || !status) return

    setIsSubmitting(true)

    setTimeout(() => {
      setInventory((prev) =>
        prev.map((item) =>
          item.id === selectedItem.id
            ? {
              ...item,
              product,
              code,
              purchaseDate,
              expiryDate,
              status,
              referenceNumber: referenceNumber || undefined,
              uploadedBy: uploadedBy || undefined,
            }
            : item
        )
      )
      setIsSubmitting(false)
      closeModal()
    }, 300)
  }

  const handleDelete = async () => {
    if (!selectedItem) return

    setIsSubmitting(true)

    setTimeout(() => {
      setInventory((prev) => prev.filter((item) => item.id !== selectedItem.id))
      setIsSubmitting(false)
      closeModal()
    }, 300)
  }

  const tableRows = paginatedInventory.map((item) => ({
    id: item.id,
    product: item.product,
    code: item.code,
    purchaseDate: item.purchaseDate,
    expiryDate: item.expiryDate,
    status: item.status,
    raw: item,
  }))

  const totalPages = Math.max(1, Math.ceil(inventory.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* @ts-ignore - Header is a JSX component */}
      <Header
        title={
          <>
            Procure And Dispatch &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Voucher Inventory</span>
          </>
        }
        subtitle="Manage voucher inventory and track voucher status"
        addLabel="Add Voucher"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      {/* @ts-ignore - CommonTable is a JSX component */}
      <CommonTable
        data={tableRows}
        emptyMessage="No voucher inventory found. Use 'Add Voucher' to create one."
        minWidth="1300px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '100px' },
          { key: 'product', label: 'Product', width: '280px', flexible: true, align: 'left' },
          { key: 'code', label: 'Code', width: '150px', align: 'left' },
          { key: 'purchaseDate', label: 'Purchase Date', width: '150px' },
          { key: 'expiryDate', label: 'Expiry Date', width: '150px' },
          { key: 'status', label: 'Status', width: '120px' },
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

      {/* Add Modal */}
      <AddVoucherModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        product={product}
        setProduct={setProduct}
        code={code}
        setCode={setCode}
        purchaseDate={purchaseDate}
        setPurchaseDate={setPurchaseDate}
        expiryDate={expiryDate}
        setExpiryDate={setExpiryDate}
        status={status}
        setStatus={setStatus}
        referenceNumber={referenceNumber}
        setReferenceNumber={setReferenceNumber}
        uploadedBy={uploadedBy}
        setUploadedBy={setUploadedBy}
        onAdd={handleAddItem}
        isSubmitting={isSubmitting}
      />

      {/* View Modal */}
      <ViewVoucherModal isOpen={activeModal === 'view'} onClose={closeModal} item={selectedItem} />

      {/* Edit Modal */}
      <EditVoucherModal
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        item={selectedItem}
        product={product}
        setProduct={setProduct}
        code={code}
        setCode={setCode}
        purchaseDate={purchaseDate}
        setPurchaseDate={setPurchaseDate}
        expiryDate={expiryDate}
        setExpiryDate={setExpiryDate}
        status={status}
        setStatus={setStatus}
        referenceNumber={referenceNumber}
        setReferenceNumber={setReferenceNumber}
        uploadedBy={uploadedBy}
        setUploadedBy={setUploadedBy}
        onSave={handleSaveEdit}
        isSubmitting={isSubmitting}
      />

      {/* Delete Modal */}
      <DeleteVoucherModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
