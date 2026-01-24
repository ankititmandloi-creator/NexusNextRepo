'use client'

import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/button'
import { fetchGiftDispatches } from './services/giftDispatchApi'
import Header from '../../../basic-master/address-master/common/components/Header.jsx'
import CommonTable from '../../../basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '../../../basic-master/address-master/common/components/Pagination.jsx'
import Actions from '../../../basic-master/address-master/common/components/Actions.jsx'
import AddGiftDispatchModal from './components/AddGiftDispatchModal'
import EditGiftDispatchModal from './components/EditGiftDispatchModal'
import ViewGiftDispatchModal from './components/ViewGiftDispatchModal'
import DeleteGiftDispatchModal from './components/DeleteGiftDispatchModal'

export default function GiftDispatchDetailsPage() {
  const [dispatches, setDispatches] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [selectedDispatch, setSelectedDispatch] = useState(null)

  // Form states
  const [redemptionHeader, setRedemptionHeader] = useState('')
  const [redemptionDetail, setRedemptionDetail] = useState('')
  const [address, setAddress] = useState('')
  const [consignmentReference, setConsignmentReference] = useState('')
  const [docket, setDocket] = useState('')
  const [shippingDate, setShippingDate] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [deliveryProof, setDeliveryProof] = useState('')
  const [status, setStatus] = useState('pending')

  // Load dispatches on mount
  useEffect(() => {
    const loadDispatches = async () => {
      const data = await fetchGiftDispatches()
      setDispatches(Array.isArray(data) ? data : [])
    }
    loadDispatches()
  }, [])

  const itemsPerPage = 10
  const safeDispatches = Array.isArray(dispatches) ? dispatches : []
  const totalPages = Math.ceil(safeDispatches.length / itemsPerPage)

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return safeDispatches.slice(startIndex, startIndex + itemsPerPage)
  }, [safeDispatches, currentPage])

  const resetForm = () => {
    setRedemptionHeader('')
    setRedemptionDetail('')
    setAddress('')
    setConsignmentReference('')
    setDocket('')
    setShippingDate('')
    setDeliveryDate('')
    setDeliveryProof('')
    setStatus('pending')
  }

  const closeAddModal = () => {
    setIsAddOpen(false)
    resetForm()
  }

  const closeEditModal = () => {
    setIsEditOpen(false)
    setSelectedDispatch(null)
    resetForm()
  }

  const closeDeleteModal = () => {
    setIsDeleteOpen(false)
    setSelectedDispatch(null)
  }

  const closeViewModal = () => {
    setIsViewOpen(false)
    setSelectedDispatch(null)
  }

  const handleAdd = () => {
    const newDispatch = {
      id: `GD-${String(dispatches.length + 1).padStart(3, '0')}`,
      redemptionHeader,
      redemptionDetail,
      address,
      consignmentReference,
      docket,
      shippingDate,
      deliveryDate: deliveryDate || undefined,
      deliveryProof: deliveryProof || undefined,
      status,
    }

    setTimeout(() => {
      setDispatches([...dispatches, newDispatch])
      closeAddModal()
    }, 500)
  }

  const handleEdit = () => {
    if (!selectedDispatch) return

    const updatedDispatches = dispatches.map((d) =>
      d.id === selectedDispatch.id
        ? {
          ...d,
          redemptionHeader,
          redemptionDetail,
          address,
          consignmentReference,
          docket,
          shippingDate,
          deliveryDate: deliveryDate || undefined,
          deliveryProof: deliveryProof || undefined,
          status,
        }
        : d
    )

    setTimeout(() => {
      setDispatches(updatedDispatches)
      closeEditModal()
    }, 500)
  }

  const handleDelete = () => {
    if (!selectedDispatch) return

    setTimeout(() => {
      setDispatches(dispatches.filter((d) => d.id !== selectedDispatch.id))
      closeDeleteModal()
    }, 500)
  }

  const openEditModal = (dispatch) => {
    setSelectedDispatch(dispatch)
    setRedemptionHeader(dispatch.redemptionHeader)
    setRedemptionDetail(dispatch.redemptionDetail)
    setAddress(dispatch.address || '')
    setConsignmentReference(dispatch.consignmentReference)
    setDocket(dispatch.docket)
    setShippingDate(dispatch.shippingDate)
    setDeliveryDate(dispatch.deliveryDate || '')
    setDeliveryProof(dispatch.deliveryProof || '')
    setStatus(dispatch.status.toLowerCase().replace(' ', '-'))
    setIsEditOpen(true)
  }

  const openDeleteModal = (dispatch) => {
    setSelectedDispatch(dispatch)
    setIsDeleteOpen(true)
  }

  const openViewModal = (dispatch) => {
    setSelectedDispatch(dispatch)
    setIsViewOpen(true)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const tableRows = paginatedData.map((item) => ({
    id: item.id,
    redemptionHeader: item.redemptionHeader,
    redemptionDetail: item.redemptionDetail,
    consignmentReference: item.consignmentReference,
    docket: item.docket,
    shippingDate: item.shippingDate,
    deliveryDate: item.deliveryDate || '-',
    deliveryProof: item.deliveryProof || '-',
    status: (
      <span
        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${item.status === 'Delivered'
            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : item.status === 'In Transit'
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
              : item.status === 'Processing'
                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                : item.status === 'Pending'
                  ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                  : item.status === 'Cancelled'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
          }`}
      >
        {item.status}
      </span>
    ),
    raw: item,
  }))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      <Header
        title={
          <>
            Procure And Dispatch &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Gift Dispatch Details</span>
          </>
        }
        subtitle="Track and manage gift dispatch and delivery details"
        addLabel="Add Dispatch"
        onAdd={() => setIsAddOpen(true)}
        dropdownOptions={[
          { label: 'Import from Excel' },
          { label: 'Export to Excel' },
          { label: 'Download Format' },
        ]}
      />

      <CommonTable
        data={tableRows}
        emptyMessage="No gift dispatches found. Use 'Add Dispatch' to create one."
        minWidth="1400px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '100px' },
          { key: 'redemptionHeader', label: 'Redemption Header', width: '150px', flexible: true, align: 'left' },
          { key: 'redemptionDetail', label: 'Redemption Detail', width: '250px', flexible: true, align: 'left' },
          { key: 'consignmentReference', label: 'Consignment Ref', width: '180px', flexible: true, align: 'left' },
          { key: 'docket', label: 'Docket', width: '150px', flexible: true, align: 'left' },
          { key: 'shippingDate', label: 'Shipping Date', width: '130px' },
          { key: 'deliveryDate', label: 'Delivery Date', width: '130px' },
          { key: 'deliveryProof', label: 'Delivery Proof', width: '150px' },
          { key: 'status', label: 'Status', width: '120px' },
        ]}
        renderActions={(row) => (
          <div className="flex items-center gap-2">
            <Button onClick={() => openViewModal(row.raw)} className="px-3 py-1.5 h-8 whitespace-nowrap">
              View
            </Button>
            <Actions
              onEdit={() => openEditModal(row.raw)}
              onDelete={() => openDeleteModal(row.raw)}
            />
          </div>
        )}
        pagination={
          <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        }
      />

      <AddGiftDispatchModal
        isOpen={isAddOpen}
        onClose={closeAddModal}
        redemptionHeader={redemptionHeader}
        setRedemptionHeader={setRedemptionHeader}
        redemptionDetail={redemptionDetail}
        setRedemptionDetail={setRedemptionDetail}
        address={address}
        setAddress={setAddress}
        consignmentReference={consignmentReference}
        setConsignmentReference={setConsignmentReference}
        docket={docket}
        setDocket={setDocket}
        shippingDate={shippingDate}
        setShippingDate={setShippingDate}
        deliveryDate={deliveryDate}
        setDeliveryDate={setDeliveryDate}
        status={status}
        setStatus={setStatus}
        deliveryProof={deliveryProof}
        setDeliveryProof={setDeliveryProof}
        onAdd={handleAdd}
      />

      <EditGiftDispatchModal
        isOpen={isEditOpen}
        onClose={closeEditModal}
        redemptionHeader={redemptionHeader}
        setRedemptionHeader={setRedemptionHeader}
        redemptionDetail={redemptionDetail}
        setRedemptionDetail={setRedemptionDetail}
        address={address}
        setAddress={setAddress}
        consignmentReference={consignmentReference}
        setConsignmentReference={setConsignmentReference}
        docket={docket}
        setDocket={setDocket}
        shippingDate={shippingDate}
        setShippingDate={setShippingDate}
        deliveryDate={deliveryDate}
        setDeliveryDate={setDeliveryDate}
        status={status}
        setStatus={setStatus}
        deliveryProof={deliveryProof}
        setDeliveryProof={setDeliveryProof}
        onSave={handleEdit}
      />

      <ViewGiftDispatchModal
        isOpen={isViewOpen}
        onClose={closeViewModal}
        dispatch={selectedDispatch}
      />

      <DeleteGiftDispatchModal
        isOpen={isDeleteOpen}
        onClose={closeDeleteModal}
        dispatch={selectedDispatch}
        onConfirm={handleDelete}
      />
    </div>
  )
}
