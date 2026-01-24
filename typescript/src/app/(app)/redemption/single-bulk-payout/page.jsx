// @ts-nocheck
'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import {
  DeleteAlert,
  EditAlert,
  ViewAlert,
} from '@/app/(app)/basic-master/address-master/common/components/Alert.jsx'
import AddSingleBulkPayoutModal from './components/AddSingleBulkPayoutModal.jsx'
import {
  initialSingleBulkPayouts,
  requestRewardTypes,
  customerTypes,
  tdsApplicableOptions,
  requestStatusOptions,
} from './services/singleBulkPayoutService'

const ITEMS_PER_PAGE = 10

export default function SingleBulkPayoutPage() {
  const [payouts, setPayouts] = useState(initialSingleBulkPayouts)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedPayout, setSelectedPayout] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add form state
  const [form, setForm] = useState({
    customer: '',
    requestRewardTypeId: '',
    customerTypeId: '',
    payoutStartDate: '',
    payoutEndDate: '',
    isTDSApplicableId: '',
    requestCreatedBy: '',
    requestStatusId: '',
  })

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(payouts.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [payouts, currentPage])

  const paginatedPayouts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return payouts.slice(start, start + ITEMS_PER_PAGE)
  }, [payouts, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openModal = (type, payload) => {
    setActiveModal(type)
    setSelectedPayout(payload ?? null)
    if (type === 'add') {
      setForm({
        customer: '',
        requestRewardTypeId: '',
        customerTypeId: '',
        payoutStartDate: '',
        payoutEndDate: '',
        isTDSApplicableId: '',
        requestCreatedBy: '',
        requestStatusId: '',
      })
    }
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedPayout(null)
  }

  const handleAddPayout = () => {
    const rewardType = requestRewardTypes.find((r) => r.id === Number(form.requestRewardTypeId))
    const customerType = customerTypes.find((c) => c.id === Number(form.customerTypeId))
    const tdsApplicable = tdsApplicableOptions.find((t) => t.id === Number(form.isTDSApplicableId))
    const requestStatus = requestStatusOptions.find((s) => s.id === Number(form.requestStatusId))

    if (
      !form.customer ||
      !rewardType ||
      !customerType ||
      !form.payoutStartDate ||
      !form.payoutEndDate ||
      !tdsApplicable ||
      !form.requestCreatedBy ||
      !requestStatus
    ) {
      return
    }

    const newPayout = {
      id: `SBP-${String(payouts.length + 1).padStart(3, '0')}`,
      transactionNumber: `TXN-2025-${String(payouts.length + 1).padStart(3, '0')}`,
      requestRewardType: rewardType.name,
      customerType: customerType.name,
      payoutStartDate: form.payoutStartDate,
      payoutEndDate: form.payoutEndDate,
      requestStatus: requestStatus.name,
      isTDSApplicable: tdsApplicable.name,
      requestCreatedBy: form.requestCreatedBy,
      requestApprovedBy: 'N/A',
    }

    setPayouts((prev) => [...prev, newPayout])
    closeModal()
  }

  const handleSaveEdit = (editForm) => {
    if (!selectedPayout) return

    setPayouts((prev) =>
      prev.map((payout) =>
        payout.id === selectedPayout.id
          ? {
            ...payout,
            requestCreatedBy: editForm.requestCreatedBy || payout.requestCreatedBy,
            requestApprovedBy: editForm.requestApprovedBy || payout.requestApprovedBy,
          }
          : payout
      )
    )
  }

  const handleDelete = () => {
    if (!selectedPayout) return
    setPayouts((prev) => prev.filter((payout) => payout.id !== selectedPayout.id))
  }

  const tableRows = paginatedPayouts.map((payout) => ({
    id: payout.id,
    transactionNumber: payout.transactionNumber,
    requestRewardType: payout.requestRewardType,
    customerType: payout.customerType,
    payoutStartDate: payout.payoutStartDate,
    payoutEndDate: payout.payoutEndDate,
    requestStatus: payout.requestStatus,
    isTDSApplicable: payout.isTDSApplicable,
    requestCreatedBy: payout.requestCreatedBy,
    requestApprovedBy: payout.requestApprovedBy,
    raw: payout,
  }))

  const totalPages = Math.max(1, Math.ceil(payouts.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* @ts-ignore - Header is a JSX component */}
      <Header
        title="Single / Bulk Payout"
        subtitle="Manage single and bulk payout requests, reward types, and approval status"
        addLabel="Add Single / Bulk Payout"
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
        emptyMessage="No payout records found."
        minWidth="2400px"
        stickyColumns={true}
        actionColumnWidth="150px"
        columns={[
          { key: 'id', label: 'ID', width: '120px' },
          { key: 'transactionNumber', label: 'Transaction Number', width: '180px', flexible: true, align: 'left' },
          { key: 'requestRewardType', label: 'Request Reward Type', width: '180px', flexible: true, align: 'left' },
          { key: 'customerType', label: 'Customer Type', width: '160px', align: 'left' },
          { key: 'payoutStartDate', label: 'Payout Start Date', width: '160px' },
          { key: 'payoutEndDate', label: 'Payout End Date', width: '160px' },
          { key: 'requestStatus', label: 'Request Status', width: '150px' },
          { key: 'isTDSApplicable', label: 'Is TDS Applicable?', width: '170px' },
          { key: 'requestCreatedBy', label: 'Request Created By', width: '180px', flexible: true, align: 'left' },
          { key: 'requestApprovedBy', label: 'Request Approved By', width: '190px', flexible: true, align: 'left' },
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

      {/* Add Single / Bulk Payout Alert */}
      <AddSingleBulkPayoutModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        form={form}
        setForm={setForm}
        onAdd={handleAddPayout}
      />

      {selectedPayout && (
        <>
          <ViewAlert
            isOpen={activeModal === 'view'}
            onClose={closeModal}
            title="Payout Details"
            message="View the details of the selected payout"
            fields={{
              ID: selectedPayout.id,
              'Transaction Number': selectedPayout.transactionNumber,
              'Request Reward Type': selectedPayout.requestRewardType,
              'Customer Type': selectedPayout.customerType,
              'Payout Start Date': selectedPayout.payoutStartDate,
              'Payout End Date': selectedPayout.payoutEndDate,
              'Request Status': selectedPayout.requestStatus,
              'Is TDS Applicable?': selectedPayout.isTDSApplicable,
              'Request Created By': selectedPayout.requestCreatedBy,
              'Request Approved By': selectedPayout.requestApprovedBy,
            }}
          />

          <EditAlert
            isOpen={activeModal === 'edit'}
            onClose={closeModal}
            title="Edit Payout"
            message="Update the payout details"
            fields={{
              requestCreatedBy: selectedPayout.requestCreatedBy,
              requestApprovedBy: selectedPayout.requestApprovedBy,
            }}
            onSave={handleSaveEdit}
          />

          <DeleteAlert
            isOpen={activeModal === 'delete'}
            onClose={closeModal}
            title="Delete Payout?"
            message={`Do you really want to delete the payout "${selectedPayout.transactionNumber}"?`}
            onConfirm={handleDelete}
          />
        </>
      )}
    </div>
  )
}
