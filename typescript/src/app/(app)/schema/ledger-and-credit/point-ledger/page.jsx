'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/button'
import { Heading } from '@/components/heading'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/components/dropdown'
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { fetchPointLedgers } from './services/pointLedgerApi'
import ViewPointLedgerModal from './components/ViewPointLedgerModal'

const ITEMS_PER_PAGE = 10

export default function PointLedgerPage() {
  const [ledgers, setLedgers] = useState([])
  const [activeModal, setActiveModal] = useState(null)
  const [selectedLedger, setSelectedLedger] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Load ledgers on mount
  useEffect(() => {
    const loadLedgers = async () => {
      const data = await fetchPointLedgers()
      setLedgers(Array.isArray(data) ? data : [])
    }
    loadLedgers()
  }, [])

  // Calculate pagination
  const safeLedgers = Array.isArray(ledgers) ? ledgers : []
  const totalPages = Math.max(1, Math.ceil(safeLedgers.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentLedgers = safeLedgers.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleView = (ledger) => {
    setSelectedLedger(ledger)
    setActiveModal('view')
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedLedger(null)
  }

  const handleImportExcel = () => {
    console.log('Import from Excel clicked')
  }

  const handleExportExcel = () => {
    console.log('Export to Excel clicked')
  }

  const handleDownloadFormat = () => {
    console.log('Download Format clicked')
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header - Sticky */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Point Ledger</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              View all point ledger transactions
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dropdown>
              <DropdownButton outline>
                Your Data
                <ChevronDownIcon />
              </DropdownButton>
              <DropdownMenu>
                <DropdownItem onClick={handleImportExcel}>Import from Excel</DropdownItem>
                <DropdownItem onClick={handleExportExcel}>Export to Excel</DropdownItem>
                <DropdownItem onClick={handleDownloadFormat}>Download Format</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Container with synchronized scroll */}
        <div
          className="flex-1 overflow-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar]:h-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-300
          [&::-webkit-scrollbar-thumb]:rounded-full
          dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600"
        >
          <div className="min-w-[1400px]">
            {/* Table Header - Sticky */}
            <div className="sticky top-0 z-10 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
              <div className="w-[8%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
              <div className="w-[10%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Ledger Date</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Customer ID</div>
              <div className="w-[18%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Firm Name</div>
              <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Ledger Category</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Earn Point</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Redeem Point</div>
              <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Expire Points</div>
              <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Balance Point</div>
              <div className="w-[8%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Action</div>
            </div>

            {/* Table Body */}
            <div>
              {ledgers.length === 0 ? (
                <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
                  No point ledger records found.
                </div>
              ) : (
                currentLedgers.map((ledger, index) => (
                  <div
                    key={ledger.id}
                    className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${index === currentLedgers.length - 1 ? 'border-b-0' : ''
                      }`}
                  >
                    <div className="w-[8%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {ledger.id}
                    </div>
                    <div className="w-[10%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.ledgerDate}
                    </div>
                    <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.customerId}
                    </div>
                    <div className="w-[18%] text-sm font-medium text-zinc-950 dark:text-white truncate pr-2">
                      {ledger.firmName}
                    </div>
                    <div className="w-[12%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.ledgerCategory}
                    </div>
                    <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.earnPoint}
                    </div>
                    <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.redeemPoint}
                    </div>
                    <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.expirePoints}
                    </div>
                    <div className="w-[8%] text-sm text-zinc-600 dark:text-zinc-400">
                      {ledger.balancePoint}
                    </div>
                    <div className="w-[8%] px-2 flex items-center justify-center">
                      <Button color="dark/zinc" onClick={() => handleView(ledger)} className="text-xs">
                        View
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Pagination Footer */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      {/* View Point Ledger Modal */}
      <ViewPointLedgerModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        selectedLedger={selectedLedger}
      />
    </div>
  )
}
