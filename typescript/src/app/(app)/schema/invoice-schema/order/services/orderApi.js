// Order Data and API Service

export const availableSellers = [
  { id: 1, name: 'Test Account Distributor', code: 'TAD001' },
  { id: 2, name: 'ABC Distributor', code: 'ABC001' },
  { id: 3, name: 'XYZ Distributor', code: 'XYZ001' },
]

export const availableBuyers = [
  { id: 1, name: 'Auto Parts Store', code: 'APS001' },
  { id: 2, name: 'Alpha Operations Pvt Ltd', code: 'ALP001' },
  { id: 3, name: 'Gamma Distributors', code: 'GAM001' },
  { id: 4, name: 'Test User 1', code: 'TU001' },
  { id: 5, name: 'Test Retailer', code: 'TR001' },
  { id: 6, name: 'Test', code: 'TEST001' },
]

export const orderStatusOptions = [
  { id: '1', name: 'Pending' },
  { id: '2', name: 'Approved' },
  { id: '3', name: 'Rejected' },
  { id: '4', name: 'Completed' },
]

export const flagOptions = [
  { id: '1', name: 'Not Synced' },
  { id: '2', name: 'Synced' },
  { id: '3', name: 'Pending' },
]

export const initialOrders = [
  {
    id: 329,
    orderDate: '2023-03-20',
    orderNumber: 'S105320000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Auto Parts Store',
    buyerCustomerCode: '',
    orderQuantity: 32,
    orderValue: '31779.00',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-03-31',
    remark: '',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 2174,
    orderDate: '2023-05-10',
    orderNumber: 'S10000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Alpha Operations Pvt Ltd',
    buyerCustomerCode: '',
    orderQuantity: 1,
    orderValue: '1719.00',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-05-11',
    remark: 'Test',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 2401,
    orderDate: '2023-05-15',
    orderNumber: 'S424070000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Gamma Distributors',
    buyerCustomerCode: '',
    orderQuantity: 13,
    orderValue: '6254.00',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-05-20',
    remark: '',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5024,
    orderDate: '2023-06-30',
    orderNumber: 'S183440000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test User 1',
    buyerCustomerCode: '',
    orderQuantity: 7,
    orderValue: '1260.90',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-14',
    remark: 'Generic Remark',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5025,
    orderDate: '2023-06-30',
    orderNumber: 'S183440000003',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test User 1',
    buyerCustomerCode: '',
    orderQuantity: 3,
    orderValue: '534.42',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-04',
    remark: 'Jhj',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5026,
    orderDate: '2023-06-30',
    orderNumber: 'S183440000004',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test User 1',
    buyerCustomerCode: '',
    orderQuantity: 3,
    orderValue: '534.42',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-04',
    remark: 'Jhj',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5029,
    orderDate: '2023-06-30',
    orderNumber: 'S436850000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test Retailer',
    buyerCustomerCode: '',
    orderQuantity: 4,
    orderValue: '592.28',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-05',
    remark: 'Test',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5042,
    orderDate: '2023-06-30',
    orderNumber: 'S159070000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test',
    buyerCustomerCode: '',
    orderQuantity: 13,
    orderValue: '7851.52',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-02',
    remark: '',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5043,
    orderDate: '2023-06-30',
    orderNumber: 'S159070000003',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test',
    buyerCustomerCode: '',
    orderQuantity: 13,
    orderValue: '7851.52',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-02',
    remark: '',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
  {
    id: 5065,
    orderDate: '2023-06-30',
    orderNumber: 'S20000002',
    orderSeller: 'Test Account Distributor',
    sellerCustomerCode: '',
    orderBuyer: 'Test',
    buyerCustomerCode: '',
    orderQuantity: 5,
    orderValue: '710.28',
    attachImage: '',
    orderStatus: 'Approved',
    sapSaleOrderNumber: '',
    sapOrderDate: '',
    deliveryDate: '2023-07-11',
    remark: '',
    flag: 'Not Synced',
    shippingDifferentAddress: '',
  },
]

// Backend-ready API functions
export async function fetchOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialOrders)
    }, 300)
  })
}

export async function createOrder(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: order })
    }, 300)
  })
}

export async function updateOrderStatus(id, status) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: { id, status } })
    }, 300)
  })
}

export async function deleteOrder(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id })
    }, 300)
  })
}
