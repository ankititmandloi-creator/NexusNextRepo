// @ts-nocheck
'use client'

import { useEffect, useMemo, useState } from 'react'
import { Input } from '@/components/input'
import Header from '@/app/(app)/basic-master/address-master/common/components/Header.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import Actions from '@/app/(app)/basic-master/address-master/common/components/Actions.jsx'
import RedemptionDetailModal from './components/RedemptionDetailModal.jsx'
import { redemptionData } from './services/redemption-data.js'

const ITEMS_PER_PAGE = 10

export default function RedemptionDetailsPage() {
  const [records, setRecords] = useState(redemptionData)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [utrNumber, setUtrNumber] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Filter records by search query
  const filteredRecords = useMemo(() => {
    if (!searchQuery.trim()) return records
    const query = searchQuery.toLowerCase()
    return records.filter(
      (record) =>
        record.customerName.toLowerCase().includes(query) ||
        record.city.toLowerCase().includes(query) ||
        record.customerType.toLowerCase().includes(query) ||
        record.redemptionType.toLowerCase().includes(query)
    )
  }, [records, searchQuery])

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredRecords.length / ITEMS_PER_PAGE))
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [filteredRecords, currentPage])

  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredRecords.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredRecords, currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const openDetailModal = (record) => {
    setActiveModal('detail')
    setSelectedRecord(record)
    setUtrNumber(record.utrNumber || '')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedRecord(null)
    setUtrNumber('')
    setIsSubmitting(false)
  }

  const handleUpdateUTR = async () => {
    if (!selectedRecord || !utrNumber.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setRecords((prev) =>
        prev.map((record) =>
          record.id === selectedRecord.id
            ? { ...record, utrNumber: utrNumber.trim(), status: 'Completed' }
            : record
        )
      )
      setIsSubmitting(false)
      closeModal()
    }, 500)
  }

  const handleForceClose = async () => {
    if (!selectedRecord) return

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setRecords((prev) =>
        prev.map((record) =>
          record.id === selectedRecord.id ? { ...record, status: 'Rejected' } : record
        )
      )
      setIsSubmitting(false)
      closeModal()
    }, 500)
  }

  const formatNumber = (num) => {
    return num.toLocaleString('en-IN')
  }

  const tableRows = paginatedRecords.map((record) => ({
    customerName: record.customerName,
    date: record.date,
    city: record.city,
    customerType: record.customerType,
    redemptionType: record.redemptionType,
    points: `${formatNumber(record.points)} Points`,
    status: record.status,
    raw: record,
  }))

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / ITEMS_PER_PAGE))

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* @ts-ignore - Header is a JSX component */}
      <Header
        title={
          <>
            Redemption &nbsp;
            <span className="text-zinc-600 dark:text-zinc-300">Redemption Details</span>
          </>
        }
        subtitle="View and manage customer redemption requests"
        addLabel=""
        showAddButton={false}
        dropdownOptions={[
          { label: 'Export to Excel' },
          { label: 'Download Report' },
          { label: 'Filter by Status' },
        ]}
      />

      {/* Search Bar */}
      <div className="px-6 py-4 border-b border-zinc-950/10 dark:border-white/10">
        <Input
          type="text"
          placeholder="Search Customer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* @ts-ignore - CommonTable is a JSX component */}
      <CommonTable
        data={tableRows}
        emptyMessage="No redemption records found."
        minWidth="1400px"
        stickyColumns={true}
        columns={[
          { key: 'customerName', label: 'Customer Name', width: '200px', flexible: true, align: 'left' },
          { key: 'date', label: 'Date', width: '130px' },
          { key: 'city', label: 'City', width: '130px', flexible: true, align: 'left' },
          { key: 'customerType', label: 'Customer Type', width: '150px', flexible: true, align: 'left' },
          { key: 'redemptionType', label: 'Redemption Type', width: '170px', flexible: true, align: 'left' },
          { key: 'points', label: 'Points', width: '130px' },
          { key: 'status', label: 'Status', width: '120px' },
        ]}
        renderActions={(row) => (
          <Actions onView={() => openDetailModal(row.raw)} hideEdit hideDelete />
        )}
        pagination={
          <CommonPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        }
      />

      {/* Detail Modal */}
      {selectedRecord && (
        <RedemptionDetailModal
          isOpen={activeModal === 'detail'}
          onClose={closeModal}
          record={selectedRecord}
          utrNumber={utrNumber}
          onUtrChange={setUtrNumber}
          onUpdateUTR={handleUpdateUTR}
          onForceClose={handleForceClose}
          isSubmitting={isSubmitting}
          formatNumber={formatNumber}
        />
      )}
    </div>
  )
}
