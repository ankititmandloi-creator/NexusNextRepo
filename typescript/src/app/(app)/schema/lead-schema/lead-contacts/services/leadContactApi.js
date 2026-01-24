// Lead Contacts Data and API Service

export const contactTypeOptions = [
  { id: '1', name: 'Retailer' },
  { id: '2', name: 'Distributor' },
  { id: '3', name: 'Mechanic' },
  { id: '4', name: 'Plant' },
  { id: '5', name: 'Fleet Owner' },
  { id: '6', name: 'Contractor' },
  { id: '7', name: 'Builder' },
  { id: '8', name: 'Architect' },
  { id: '9', name: 'Other' },
]

export const initialContacts = [
  {
    id: 'LC001',
    personName: 'Example Name 1',
    mobileNumber: '1234567890',
    emailAddress: 'example1@example.com',
    designation: 'Owner',
    contactType: 'Retailer',
  },
  {
    id: 'LC002',
    personName: 'Example Name 2',
    mobileNumber: '1234567890',
    emailAddress: 'example2@example.com',
    designation: 'Project Manager',
    contactType: 'Distributor',
  },
  {
    id: 'LC003',
    personName: 'Example Name 3',
    mobileNumber: '1234567890',
    emailAddress: 'example3@example.com',
    designation: 'Site Engineer',
    contactType: 'Contractor',
  },
  {
    id: 'LC004',
    personName: 'Example Name 4',
    mobileNumber: '1234567890',
    emailAddress: 'example4@example.com',
    designation: 'Senior Mechanic',
    contactType: 'Mechanic',
  },
  {
    id: 'LC005',
    personName: 'Example Name 5',
    mobileNumber: '1234567890',
    emailAddress: 'example5@example.com',
    designation: 'Chief Architect',
    contactType: 'Architect',
  },
]

// Backend-ready API functions
export async function fetchContacts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialContacts)
    }, 300)
  })
}

export async function createContact(contact) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: contact })
    }, 300)
  })
}

export async function updateContact(id, updates) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: { id, ...updates } })
    }, 300)
  })
}

export async function deleteContact(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id })
    }, 300)
  })
}
