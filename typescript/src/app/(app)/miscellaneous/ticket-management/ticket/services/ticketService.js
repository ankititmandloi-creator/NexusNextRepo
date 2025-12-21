export const initialTickets = [
  {
    id: 1,
    ticketId: 'TKT-001',
    subject: 'Points not credited',
    description: 'Points for purchase not reflected in account after 24 hours',
    status: 'Open',
    tag: 'Redemption Query / Points Query',
    assignedTo: 'Naresh Vilas Chaudhari',
    createdDate: '2024-12-15',
    customerName: 'Rahul Verma',
    contactNumber: '+91 9876543210',
  },
  {
    id: 2,
    ticketId: 'TKT-002',
    subject: 'QR Code not scanning',
    description: 'Unable to scan QR code for product redemption',
    status: 'In progress',
    tag: 'QR Code Query',
    assignedTo: 'Naresh Vilas Chaudhari',
    createdDate: '2024-12-14',
    customerName: 'Amit Sharma',
    contactNumber: '+91 9876543211',
  },
  {
    id: 3,
    ticketId: 'TKT-003',
    subject: 'Product defect complaint',
    description: 'Received defective product, requesting replacement',
    status: 'Open',
    tag: 'Product Quality/Technical',
    assignedTo: 'Shivam Pandey',
    createdDate: '2024-12-13',
    customerName: 'Priya Singh',
    contactNumber: '+91 9876543212',
  },
]

export const ticketStatuses = ['Open', 'In progress', 'Closed']

export const ticketTags = [
  'Redemption Query / Points Query',
  'QR Code Query',
  'Product Quality/Technical',
  'Gift Receiving Issue',
  'Deliver/ Availability',
  'Invoice / Price Related Query',
  'Employee Incentives / Salary',
  'KYC Related Query',
  'Visit Query',
  'Other Query',
]

export const assignees = ['Naresh Vilas Chaudhari', 'Shivam Pandey', 'Sankit Singh']
