'use client'

import { useState } from 'react'
import { Button } from '@/components/button'
import { Heading } from '@/components/heading'
import { Badge } from '@/components/badge'
import { Select } from '@/components/select'
import CommonPagination from '@/app/(app)/basic-master/address-master/common/components/Pagination.jsx'
import CommonTable from '@/app/(app)/basic-master/address-master/common/components/Table.jsx'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/components/dropdown'
import { ChevronDownIcon } from '@heroicons/react/16/solid'
import { initialOrders, orderStatusOptions } from './services/orderApi'
import AddOrderModal from './components/AddOrderModal'

const ITEMS_PER_PAGE = 10

export default function OrderPage() {
  const [orders, setOrders] = useState(initialOrders)
  const [activeModal, setActiveModal] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Add Order Form State
  const [addForm, setAddForm] = useState({
    orderSeller: null,
    sellerCustomerCode: '',
    orderBuyer: null,
    buyerCustomerCode: '',
    orderDate: '',
    orderNumber: '',
    orderQuantity: '',
    orderValue: '',
    attachImage: null,
    orderStatus: '2',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '',
    remark: '',
    flag: '1',
    shippingDifferentAddress: '',
  })

  // Calculate pagination
  const totalPages = Math.max(1, Math.ceil(orders.length / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentOrders = orders.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleAddOrderClick = () => {
    setActiveModal('add')
    setAddForm({
      orderSeller: null,
      sellerCustomerCode: '',
      orderBuyer: null,
      buyerCustomerCode: '',
      orderDate: '',
      orderNumber: '',
      orderQuantity: '',
      orderValue: '',
      attachImage: null,
      orderStatus: '2',
      sapSaleOrderNumber: '',
      sapOrderDate: '',
      deliveryDate: '',
      remark: '',
      flag: '1',
      shippingDifferentAddress: '',
    })
  }

  const closeModal = () => {
    setActiveModal(null)
  }

  const handleStatusChange = (orderId, newStatusId) => {
    if (!newStatusId) return
    const status = orderStatusOptions.find((s) => s.id === newStatusId)
    if (!status) return

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, orderStatus: status.name } : order
      )
    )
  }

  const handleAddOrderSubmit = () => {
    if (!addForm.orderSeller || !addForm.orderBuyer || !addForm.orderDate || !addForm.orderNumber) {
      alert('Please fill in all required fields')
      return
    }

    const newOrder = {
      id: Math.max(...orders.map((o) => o.id)) + 1,
      orderDate: addForm.orderDate,
      orderNumber: addForm.orderNumber,
      orderSeller: addForm.orderSeller.name,
      sellerCustomerCode: addForm.sellerCustomerCode,
      orderBuyer: addForm.orderBuyer.name,
      buyerCustomerCode: addForm.buyerCustomerCode,
      orderQuantity: parseInt(addForm.orderQuantity) || 0,
      orderValue: addForm.orderValue,
      attachImage: addForm.attachImage?.name || '',
      orderStatus: orderStatusOptions.find((s) => s.id === addForm.orderStatus)?.name || 'Pending',
      sapSaleOrderNumber: addForm.sapSaleOrderNumber,
      sapOrderDate: addForm.sapOrderDate,
      deliveryDate: addForm.deliveryDate,
      remark: addForm.remark,
      flag: addForm.flag === '1' ? 'Not Synced' : addForm.flag === '2' ? 'Synced' : 'Pending',
      shippingDifferentAddress: addForm.shippingDifferentAddress,
    }

    setOrders([...orders, newOrder])
    closeModal()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'lime'
      case 'Pending':
        return 'amber'
      case 'Rejected':
        return 'red'
      case 'Completed':
        return 'cyan'
      default:
        return 'zinc'
    }
  }

  const getFlagColor = (flag) => {
    switch (flag) {
      case 'Synced':
        return 'lime'
      case 'Not Synced':
        return 'red'
      case 'Pending':
        return 'amber'
      default:
        return 'zinc'
    }
  }

  return (
    <div className="flex h-[calc(100vh-110px)] flex-col">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between pb-4">
        <Heading>Orders</Heading>
        <div className="flex items-center gap-3">
          <Dropdown>
            <DropdownButton color="white">
              Your Data
              <ChevronDownIcon />
            </DropdownButton>
            <DropdownMenu>
              <DropdownItem>Export</DropdownItem>
              <DropdownItem>Import</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Button color="dark/zinc" onClick={handleAddOrderClick}>
            Add Order
          </Button>
        </div>
      </div>

      {/* Table using CommonTable with sticky columns */}
      <CommonTable
        data={currentOrders.map(order => ({
          id: order.id,
          orderDate: order.orderDate,
          orderNumber: order.orderNumber,
          orderSeller: order.orderSeller,
          orderBuyer: order.orderBuyer,
          orderQuantity: order.orderQuantity,
          orderValue: `₹${order.orderValue}`,
          orderStatus: <Badge color={getStatusColor(order.orderStatus)}>{order.orderStatus}</Badge>,
          changeStatus: (
            <Select
              value={orderStatusOptions.find((s) => s.name === order.orderStatus)?.id.toString() || ''}
              onChange={(e) => handleStatusChange(order.id, e.target.value)}
              className="text-xs"
            >
              <option value="">Change...</option>
              {orderStatusOptions.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.name}
                </option>
              ))}
            </Select>
          ),
          deliveryDate: order.deliveryDate,
          remark: order.remark || '-',
          flag: <Badge color={getFlagColor(order.flag)}>{order.flag}</Badge>,
          raw: order,
        }))}
        emptyMessage="No orders found."
        minWidth="1600px"
        stickyColumns={true}
        columns={[
          { key: 'id', label: 'ID', width: '80px' },
          { key: 'orderNumber', label: 'Order Number', width: '160px', flexible: true, align: 'left' },
          { key: 'orderDate', label: 'Order Date', width: '130px' },
          { key: 'orderSeller', label: 'Order Seller', width: '180px', flexible: true, align: 'left' },
          { key: 'orderBuyer', label: 'Order Buyer', width: '180px', flexible: true, align: 'left' },
          { key: 'orderQuantity', label: 'Quantity', width: '100px' },
          { key: 'orderValue', label: 'Order Value', width: '130px' },
          { key: 'orderStatus', label: 'Status', width: '120px' },
          { key: 'changeStatus', label: 'Change Status', width: '150px' },
          { key: 'deliveryDate', label: 'Delivery Date', width: '130px' },
          { key: 'remark', label: 'Remark', width: '180px', flexible: true, align: 'left' },
          { key: 'flag', label: 'Flag', width: '120px' },
        ]}
        pagination={
          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        }
      />

      <AddOrderModal
        isOpen={activeModal === 'add'}
        onClose={closeModal}
        addForm={addForm}
        onFormChange={setAddForm}
        onSubmit={handleAddOrderSubmit}
      />
    </div>
  )
}
