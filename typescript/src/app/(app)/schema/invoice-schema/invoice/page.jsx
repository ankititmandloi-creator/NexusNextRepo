'use client'

import { useState } from 'react'
import { Heading } from '@/components/heading'
import { Badge } from '@/components/badge'
import { Select } from '@/components/select'
import { Button } from '@/components/button'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/components/dropdown'
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/16/solid'
import { initialInvoices, statusOptions, invoiceDetailsMap } from './services/invoiceApi'
import AddInvoiceModal from './components/AddInvoiceModal'
import AddProductModal from './components/AddProductModal'
import ViewInvoiceModal from './components/ViewInvoiceModal'

const ITEMS_PER_PAGE = 10

export default function InvoicePage() {
  const [invoices, setInvoices] = useState(initialInvoices)
  const [activeModal, setActiveModal] = useState(null)
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add Invoice Form State
  const [addForm, setAddForm] = useState({
    invoiceSeller: null,
    invoiceBuyer: null,
    invoiceDate: '',
    invoiceNumber: '',
    invoiceStatus: '1',
    lineItems: [],
    attachment: null,
  })

  // Add Product Form State
  const [productForm, setProductForm] = useState({
    selectedProduct: null,
    productCode: '',
    productName: '',
    quantity: 1,
    rate: 1,
    amount: 1,
  })

  // Calculate pagination
  const totalPages = Math.max(1, Math.ceil(invoices.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentInvoices = invoices.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleViewInvoice = (invoiceNumber) => {
    setSelectedInvoice(invoiceNumber)
    setActiveModal('view')
  }

  const handleAddInvoiceClick = () => {
    setActiveModal('add')
    setAddForm({
      invoiceSeller: null,
      invoiceBuyer: null,
      invoiceDate: '',
      invoiceNumber: '',
      invoiceStatus: '1',
      lineItems: [],
      attachment: null,
    })
  }

  const handleAddProductClick = () => {
    setActiveModal('addProduct')
    setProductForm({
      selectedProduct: null,
      productCode: '',
      productName: '',
      quantity: 1,
      rate: 1,
      amount: 1,
    })
  }

  const closeModal = () => {
    setActiveModal(null)
    setSelectedInvoice(null)
  }

  const handleStatusChange = (invoiceId, newStatusId) => {
    const newStatus = statusOptions.find((s) => s.id === Number(newStatusId))
    if (!newStatus) return

    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: newStatus.name } : inv))
    )
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'approved':
        return 'lime'
      case 'validated':
        return 'sky'
      case 'open':
        return 'zinc'
      case 'rejected':
        return 'red'
      default:
        return 'zinc'
    }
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

  // Handle product selection in Add Product modal
  const handleProductSelect = (product) => {
    if (!product) {
      setProductForm({
        ...productForm,
        selectedProduct: null,
        productCode: '',
        productName: '',
      })
      return
    }

    setProductForm({
      ...productForm,
      selectedProduct: product,
      productCode: product.code,
      productName: product.name,
    })
  }

  // Add product to line items
  const handleAddProductToInvoice = () => {
    if (!productForm.selectedProduct) return

    const newLineItem = {
      id: Date.now().toString(),
      productCode: productForm.productCode,
      productName: productForm.productName,
      quantity: Number(productForm.quantity),
      rate: Number(productForm.rate),
      amount: Number(productForm.amount),
    }

    setAddForm({
      ...addForm,
      lineItems: [...addForm.lineItems, newLineItem],
    })

    setActiveModal('add')
  }

  // Remove line item
  const handleRemoveLineItem = (id) => {
    setAddForm({
      ...addForm,
      lineItems: addForm.lineItems.filter((item) => item.id !== id),
    })
  }

  // Handle Add Invoice Submit
  const handleAddInvoiceSubmit = () => {
    if (!addForm.invoiceSeller || !addForm.invoiceBuyer || !addForm.invoiceNumber) {
      alert('Please fill all required fields')
      return
    }

    const status = statusOptions.find((s) => s.id === Number(addForm.invoiceStatus))
    const newInvoice = {
      id: `INV-${Date.now()}`,
      invoiceNumber: addForm.invoiceNumber,
      date: addForm.invoiceDate || new Date().toLocaleDateString('en-GB'),
      buyerName: addForm.invoiceBuyer.name,
      buyerType: addForm.invoiceBuyer.type || 'Retailer',
      status: status.name,
    }

    // Add to invoice details map for viewing
    invoiceDetailsMap[addForm.invoiceNumber] = {
      invoiceNumber: addForm.invoiceNumber,
      status: status.name,
      invoiceDate: addForm.invoiceDate || new Date().toLocaleDateString('en-GB'),
      claimDate: addForm.invoiceDate || new Date().toLocaleDateString('en-GB'),
      validatedBy: 'Not Available',
      loyaltyPoints: addForm.lineItems.reduce((sum, item) => sum + item.quantity * 5, 0),
      supplierDetails: {
        name: addForm.invoiceSeller.name,
        code: addForm.invoiceSeller.code,
        address: addForm.invoiceSeller.address,
        city: addForm.invoiceSeller.city,
        district: addForm.invoiceSeller.district,
        state: addForm.invoiceSeller.state,
        mobileNumber: addForm.invoiceSeller.mobileNumber,
      },
      buyerDetails: {
        name: addForm.invoiceBuyer.name,
        code: addForm.invoiceBuyer.code,
        portalAccess: 'Active',
        customerStatus: 'Open',
        address: addForm.invoiceBuyer.address,
        city: addForm.invoiceBuyer.city,
        district: addForm.invoiceBuyer.district,
        state: addForm.invoiceBuyer.state,
        mobileNumber: addForm.invoiceBuyer.mobileNumber,
      },
      lineItems: addForm.lineItems.map((item) => ({
        description: item.productName,
        code: item.productCode,
        hsn: '84212300',
        quantity: item.quantity,
        unit: 'PCS',
        rate: item.rate,
        amount: item.amount,
        points: item.quantity * 5,
      })),
      pointSummary: [
        {
          schemeDetails: 'General Scheme',
          points: addForm.lineItems.reduce((sum, item) => sum + item.quantity * 5, 0),
        },
      ],
    }

    setInvoices([newInvoice, ...invoices])
    closeModal()
  }

  const invoiceDetails = selectedInvoice ? invoiceDetailsMap[selectedInvoice] : null

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 110px)' }}>
      {/* Header - Sticky */}
      <div className="sticky top-0 z-20 bg-white dark:bg-zinc-900 pb-4 shrink-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-sm:w-full sm:flex-1">
            <Heading>Invoice</Heading>
            <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Manage all invoices in the system
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dropdown>
              <DropdownButton outline>
                Your Data
                <ChevronDownIcon />
              </DropdownButton>
              <DropdownMenu>
                <DropdownItem onClick={handleImportExcel}>
                  Import from Excel
                </DropdownItem>
                <DropdownItem onClick={handleExportExcel}>
                  Export to Excel
                </DropdownItem>
                <DropdownItem onClick={handleDownloadFormat}>
                  Download Format
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <Button color="dark/zinc" onClick={handleAddInvoiceClick}>
              <PlusIcon />
              Add Invoice
            </Button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="flex flex-1 flex-col rounded-lg border border-zinc-950/10 dark:border-white/10 overflow-hidden min-h-0">
        {/* Table Header - Fixed */}
        <div className="shrink-0 border-b border-zinc-950/10 dark:border-white/10 h-11 flex items-center bg-white dark:bg-zinc-900">
          <div className="w-[9%] pl-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">ID</div>
          <div className="w-[17%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Invoice Number</div>
          <div className="w-[11%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Date</div>
          <div className="w-[15%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Buyer Name</div>
          <div className="w-[9%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-left">Buyer Type</div>
          <div className="w-[10%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Status</div>
          <div className="w-[12%] text-sm font-medium text-zinc-500 dark:text-zinc-400">Change Status</div>
          <div className="w-[17%] text-sm font-medium text-zinc-500 dark:text-zinc-400 text-center">Schemas</div>
        </div>

        {/* Scrollable Table Body */}
        <div
          className="flex-1 overflow-y-auto overflow-x-auto
          [&::-webkit-scrollbar]:w-1
          [&::-webkit-scrollbar]:h-1
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-zinc-300
          [&::-webkit-scrollbar-thumb]:rounded-full
          dark:[&::-webkit-scrollbar-thumb]:bg-zinc-600"
        >
          {invoices.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-zinc-500 dark:text-zinc-400">
              No invoices found.
            </div>
          ) : (
            currentInvoices.map((invoice, index) => (
              <div
                key={invoice.id}
                className={`flex items-center py-[1.1rem] border-b border-zinc-950/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${index === currentInvoices.length - 1 ? 'border-b-0' : ''
                  }`}
              >
                <div className="w-[9%] pl-6 text-sm text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {invoice.id}
                </div>
                <div className="w-[17%] text-sm font-medium text-zinc-950 dark:text-white">
                  {invoice.invoiceNumber}
                </div>
                <div className="w-[11%] text-sm text-zinc-600 dark:text-zinc-400">
                  {invoice.date}
                </div>
                <div className="w-[15%] text-sm text-zinc-950 dark:text-white">
                  {invoice.buyerName}
                </div>
                <div className="w-[9%] text-sm text-zinc-600 dark:text-zinc-400">
                  {invoice.buyerType}
                </div>
                <div className="w-[10%] pr-2">
                  <Badge color={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                </div>
                <div className="w-[12%] pr-2">
                  <Select
                    value={statusOptions.find((s) => s.name === invoice.status)?.id.toString() || ''}
                    onChange={(e) => handleStatusChange(invoice.id, e.target.value)}
                    className="text-xs"
                  >
                    <option value="">Change...</option>
                    {statusOptions.map((status) => (
                      <option key={status.id} value={status.id}>
                        {status.name}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="w-[17%] px-4 flex items-center justify-center">
                  <Button
                    color="dark/zinc"
                    onClick={() => handleViewInvoice(invoice.invoiceNumber)}
                  >
                    View Invoice
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Footer */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      <AddInvoiceModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        addForm={addForm}
        onFormChange={setAddForm}
        onAddProductClick={handleAddProductClick}
        onRemoveLineItem={handleRemoveLineItem}
        onSubmit={handleAddInvoiceSubmit}
      />

      <AddProductModal
        isOpen={activeModal === 'addProduct'}
        productForm={productForm}
        onProductFormChange={setProductForm}
        onProductSelect={handleProductSelect}
        onClose={() => setActiveModal('add')}
        onAddProduct={handleAddProductToInvoice}
      />

      <ViewInvoiceModal
        isOpen={activeModal === 'view'}
        onClose={closeModal}
        invoiceDetails={invoiceDetails}
        getStatusColor={getStatusColor}
      />
    </div>
  )
}
