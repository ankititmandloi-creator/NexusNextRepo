// Activity Type Data and API Service

export const initialActivityTypes = [
  {
    id: 'AT001',
    activityType: 'Phone Call',
    status: 'Active',
  },
  {
    id: 'AT002',
    activityType: 'Site Visit',
    status: 'Active',
  },
  {
    id: 'AT003',
    activityType: 'Email Follow-up',
    status: 'Active',
  },
  {
    id: 'AT004',
    activityType: 'Meeting',
    status: 'Active',
  },
  {
    id: 'AT005',
    activityType: 'Presentation',
    status: 'Inactive',
  },
]

// Backend-ready API functions
export async function fetchActivityTypes() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialActivityTypes)
    }, 300)
  })
}

export async function createActivityType(activityType) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: activityType })
    }, 300)
  })
}

export async function updateActivityType(id, updates) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: { id, ...updates } })
    }, 300)
  })
}

export async function deleteActivityType(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id })
    }, 300)
  })
}
