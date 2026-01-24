// Invoice Data and API Service

export const statusOptions = [
  { id: 1, name: 'Open' },
  { id: 2, name: 'Validated' },
  { id: 3, name: 'Approved' },
  { id: 4, name: 'Rejected' },
]

export const buyerTypes = [
  { id: 1, name: 'Retailer' },
  { id: 2, name: 'Wholesaler' },
  { id: 3, name: 'Distributor' },
  { id: 4, name: 'Corporate' },
]

export const availableProducts = [
  { id: 'P001', code: 'OFHINO2LIL', name: 'OFHINO002' },
  { id: 'P002', code: 'OFHINO3LIL', name: 'OFHINO003' },
  { id: 'P003', code: 'PROD001', name: 'Product A' },
  { id: 'P004', code: 'PROD002', name: 'Product B' },
  { id: 'P005', code: 'PROD003', name: 'Product C' },
]

export const availableBuyersSellers = [
  {
    id: 'BS001',
    name: 'Alpha Corp',
    code: '80234',
    address: '123 Tech Park, Innovation Hub',
    city: 'CityName',
    district: 'DistrictName',
    state: 'StateName',
    mobileNumber: '1234567890',
    type: 'Seller',
  },
  {
    id: 'BS002',
    name: 'Beta Auto Parts',
    code: '42302',
    address: '456 Industrial Area',
    city: 'CityName',
    district: 'DistrictName',
    state: 'StateName',
    mobileNumber: '1234567890',
    type: 'Buyer',
  },
  {
    id: 'BS003',
    name: 'Gamma Trading',
    code: '42303',
    address: '789 Market Road',
    city: 'CityName',
    district: 'DistrictName',
    state: 'StateName',
    mobileNumber: '1234567890',
    type: 'Buyer',
  },
  {
    id: 'BS004',
    name: 'Delta Enterprises',
    code: '42304',
    address: '321 Station Road',
    city: 'CityName',
    district: 'DistrictName',
    state: 'StateName',
    mobileNumber: '1234567890',
    type: 'Buyer',
  },
]

export const initialInvoices = [
  {
    id: 'INV-001',
    invoiceNumber: 'IN02572526100099',
    date: '15-12-2025',
    buyerName: 'Beta Auto Parts',
    buyerType: 'Retailer',
    status: 'Approved',
  },
  {
    id: 'INV-002',
    invoiceNumber: 'IN02572526100100',
    date: '14-12-2025',
    buyerName: 'Gamma Trading',
    buyerType: 'Wholesaler',
    status: 'Validated',
  },
  {
    id: 'INV-003',
    invoiceNumber: 'IN02572526100101',
    date: '14-12-2025',
    buyerName: 'Delta Enterprises',
    buyerType: 'Retailer',
    status: 'Open',
  },
  {
    id: 'INV-004',
    invoiceNumber: 'IN02572526100102',
    date: '13-12-2025',
    buyerName: 'Epsilon Distributors',
    buyerType: 'Distributor',
    status: 'Rejected',
  },
  {
    id: 'INV-005',
    invoiceNumber: 'IN02572526100103',
    date: '13-12-2025',
    buyerName: 'Zeta Motors',
    buyerType: 'Retailer',
    status: 'Approved',
  },
  {
    id: 'INV-006',
    invoiceNumber: 'IN02572526100104',
    date: '12-12-2025',
    buyerName: 'Eta Auto Spares',
    buyerType: 'Retailer',
    status: 'Validated',
  },
  {
    id: 'INV-007',
    invoiceNumber: 'IN02572526100105',
    date: '12-12-2025',
    buyerName: 'Theta Corp',
    buyerType: 'Corporate',
    status: 'Open',
  },
  {
    id: 'INV-008',
    invoiceNumber: 'IN02572526100106',
    date: '11-12-2025',
    buyerName: 'Iota Traders',
    buyerType: 'Wholesaler',
    status: 'Approved',
  },
]

export const invoiceDetailsMap = {
  'IN02572526100099': {
    invoiceNumber: 'IN02572526100099',
    status: 'Approved',
    invoiceDate: '15-12-2025',
    claimDate: '15-12-2025',
    validatedBy: 'Not Available',
    loyaltyPoints: 5,
    supplierDetails: {
      name: 'Alpha Corp',
      code: '80234',
      address: '123 Tech Park, Innovation Hub',
      city: 'CityName',
      district: 'DistrictName',
      state: 'StateName',
      mobileNumber: '1234567890',
    },
    buyerDetails: {
      name: 'Beta Auto Parts',
      code: '42302',
      portalAccess: 'Active',
      customerStatus: 'Open',
      address: '456 Industrial Area',
      city: 'CityName',
      district: 'DistrictName',
      state: 'StateName',
      mobileNumber: '1234567890',
    },
    lineItems: [
      {
        description: 'OFHINO002',
        code: 'OFHINO2LIL',
        hsn: '84212300',
        quantity: 1,
        unit: 'PCS',
        rate: 159.90,
        amount: 159.9,
        points: 5,
      },
    ],
    pointSummary: [
      {
        schemeDetails: 'RLP Basic Retailer Scheme FY 2025',
        points: 5,
      },
    ],
  },
  'IN02572526100100': {
    invoiceNumber: 'IN02572526100100',
    status: 'Validated',
    invoiceDate: '14-12-2025',
    claimDate: '14-12-2025',
    validatedBy: 'Admin User',
    loyaltyPoints: 10,
    supplierDetails: {
      name: 'Alpha Corp',
      code: '80234',
      address: '123 Tech Park, Innovation Hub',
      city: 'CityName',
      district: 'DistrictName',
      state: 'StateName',
      mobileNumber: '1234567890',
    },
    buyerDetails: {
      name: 'Gamma Trading',
      code: '42303',
      portalAccess: 'Active',
      customerStatus: 'Open',
      address: '789 Market Road',
      city: 'CityName',
      district: 'DistrictName',
      state: 'StateName',
      mobileNumber: '1234567890',
    },
    lineItems: [
      {
        description: 'OFHINO003',
        code: 'OFHINO3LIL',
        hsn: '84212300',
        quantity: 2,
        unit: 'PCS',
        rate: 199.90,
        amount: 399.8,
        points: 10,
      },
    ],
    pointSummary: [
      {
        schemeDetails: 'RLP Basic Retailer Scheme FY 2025',
        points: 10,
      },
    ],
  },
}

// Backend-ready API functions
export async function fetchInvoices() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialInvoices)
    }, 300)
  })
}

export async function createInvoice(invoice) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: invoice })
    }, 300)
  })
}

export async function updateInvoiceStatus(id, status) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: { id, status } })
    }, 300)
  })
}

export async function fetchInvoiceDetails(invoiceNumber) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(invoiceDetailsMap[invoiceNumber])
    }, 300)
  })
}
