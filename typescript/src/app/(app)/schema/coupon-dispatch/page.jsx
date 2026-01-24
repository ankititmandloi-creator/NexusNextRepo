'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import { initialCouponDispatches, statusOptions } from './services/couponDispatchApi'
import CouponDispatchAddModal from './components/CouponDispatchAddModal'
import CouponDispatchViewModal from './components/CouponDispatchViewModal'
import CouponDispatchEditModal from './components/CouponDispatchEditModal'
import CouponDispatchDeleteModal from './components/CouponDispatchDeleteModal'

const ITEMS_PER_PAGE = 10

export default function CouponDispatchPage() {
  const [dispatches, setDispatches] = useState(initialCouponDispatches)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedDispatch, setSelectedDispatch] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add form state
  const [form, setForm] = useState({
    invoiceNumber: '',
    invoiceDate: '',
    dispatchTo: '',
    shipmentNumber: '',
    shipmentRemark: '',
    shipmentDate: '',
    statusId: '',
  })

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(dispatches.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [dispatches, currentPage])

  const paginatedDispatches = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return dispatches.slice(start, start + ITEMS_PER_PAGE)
  }, [dispatches, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedDispatch(payload ?? null)
    if (type === 'add') {
      setForm({
        invoiceNumber: '',
        invoiceDate: '',
        dispatchTo: '',
        shipmentNumber: '',
        shipmentRemark: '',
        shipmentDate: '',
        statusId: '',
      })
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedDispatch(null)
  }

  const handleAddDispatch = () => {
    const status = statusOptions.find((s) => s.id === Number(form.statusId))

    if (
      !form.invoiceNumber ||
      !form.invoiceDate ||
      !form.dispatchTo ||
      !form.shipmentNumber ||
      !form.shipmentDate ||
      !status
    ) {
      return
    }

    const newDispatch = {
      id: `CD-${String(dispatches.length + 1).padStart(3, '0')}`,
      invoiceNumber: form.invoiceNumber,
      invoiceDate: form.invoiceDate,
      dispatchTo: form.dispatchTo,
      shipmentNumber: form.shipmentNumber,
      shipmentRemark: form.shipmentRemark || '',
      shipmentDate: form.shipmentDate,
      status: status.name,
    }

    setDispatches((prev) => [...prev, newDispatch])
    closeModal()
  }

  const handleSaveEdit = (editForm) => {
    if (!selectedDispatch) return

    setDispatches((prev) =>
      prev.map((dispatch) =>
        dispatch.id === selectedDispatch.id
          ? {
            ...dispatch,
            invoiceNumber: editForm.invoiceNumber || dispatch.invoiceNumber,
            dispatchTo: editForm.dispatchTo || dispatch.dispatchTo,
            shipmentRemark: editForm.shipmentRemark || dispatch.shipmentRemark,
          }
          : dispatch
      )
    )
  }

  const handleDelete = () => {
    if (!selectedDispatch) return
    setDispatches((prev) => prev.filter((dispatch) => dispatch.id !== selectedDispatch.id))
  }

  const tableRows = paginatedDispatches.map((dispatch) => ({
    id: dispatch.id,
    invoiceNumber: dispatch.invoiceNumber,
    invoiceDate: dispatch.invoiceDate,
    dispatchTo: dispatch.dispatchTo,
    shipmentNumber: dispatch.shipmentNumber,
    shipmentRemark: dispatch.shipmentRemark || 'N/A',
    shipmentDate: dispatch.shipmentDate,
    status: dispatch.status,
    raw: dispatch,
  }))

  const totalPages = Math.max(1, Math.ceil(dispatches.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      <Header
        title="Coupon Dispatch"
        subtitle="Manage coupon dispatches, shipments, and delivery tracking"
        addLabel="Add Coupon Dispatch"
        onAdd={() => openModal('add')}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      <CommonTable
        data={tableRows}
        emptyMessage="No coupon dispatches found."
        minWidth="1800px"
        stickyColumns={true}
        actionColumnWidth="150px"
        columns={[
          { key: 'id', label: 'ID', width: '120px' },
          { key: 'invoiceNumber', label: 'Invoice Number', width: '180px', flexible: true, align: 'left' },
          { key: 'invoiceDate', label: 'Invoice Date', width: '140px' },
          { key: 'dispatchTo', label: 'Dispatch To', width: '200px', flexible: true, align: 'left' },
          { key: 'shipmentNumber', label: 'Shipment Number', width: '180px', flexible: true, align: 'left' },
          { key: 'shipmentRemark', label: 'Shipment Remark', width: '200px', flexible: true, align: 'left' },
          { key: 'shipmentDate', label: 'Shipment Date', width: '140px' },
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

      <CouponDispatchAddModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        form={form}
        onFormChange={setForm}
        onSubmit={handleAddDispatch}
      />

      <CouponDispatchViewModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        dispatch={selectedDispatch}
      />

      <CouponDispatchEditModal
        isOpen={activeModal === 'edit'}
        onClose={closeModal}
        dispatch={selectedDispatch}
        onSave={handleSaveEdit}
      />

      <CouponDispatchDeleteModal
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
        dispatch={selectedDispatch}
        onConfirm={handleDelete}
      />
    </div>
  )
}
