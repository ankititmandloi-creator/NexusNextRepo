'use client'

import { Button } from '@/components/button'
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/components/alert'

export default function ViewPointLedgerModal({ isOpen, onClose, selectedLedger }) {
  return (
    <Alert open={isOpen} onClose={onClose} size="3xl">
      <AlertTitle>Show Point Ledger</AlertTitle>
      <AlertDescription>Detailed view of point ledger transaction</AlertDescription>

      {selectedLedger && (
        <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">ID</div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.id}
              </div>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Ledger Date
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.ledgerDate}
              </div>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Customer ID
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.customerId}
              </div>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Firm Name
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.firmName}
              </div>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Ledger Category
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.ledgerCategory}
              </div>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Total Record
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedLedger.totalRecord || 'N/A'}
              </div>
            </div>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Credit Narration
            </div>
            <div className="text-sm text-zinc-900 dark:text-zinc-100">
              {selectedLedger.creditNarration || 'N/A'}
            </div>
          </div>

          <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Debit Narration
            </div>
            <div className="text-sm text-zinc-900 dark:text-zinc-100">
              {selectedLedger.debitNarration || 'N/A'}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-xs font-medium text-green-600 dark:text-green-400 mb-1">
                Earn Point
              </div>
              <div className="text-lg font-bold text-green-700 dark:text-green-300">
                {selectedLedger.earnPoint}
              </div>
            </div>

            <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              <div className="text-xs font-medium text-red-600 dark:text-red-400 mb-1">
                Redeem Point
              </div>
              <div className="text-lg font-bold text-red-700 dark:text-red-300">
                {selectedLedger.redeemPoint}
              </div>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
              <div className="text-xs font-medium text-amber-600 dark:text-amber-400 mb-1">
                Expire Points
              </div>
              <div className="text-lg font-bold text-amber-700 dark:text-amber-300">
                {selectedLedger.expirePoints}
              </div>
            </div>

            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">
                Balance Point
              </div>
              <div className="text-lg font-bold text-blue-700 dark:text-blue-300">
                {selectedLedger.balancePoint}
              </div>
            </div>
          </div>
        </div>
      )}

      <AlertActions>
        <Button color="dark/zinc" onClick={onClose}>
          Close
        </Button>
      </AlertActions>
    </Alert>
  )
}
