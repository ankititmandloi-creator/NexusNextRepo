/**
 * API Service for Base Category CRUD operations
 * Replace these mock implementations with actual API calls
 */

/**
 * Fetch all base categories from the server
 * @returns {Promise<Array>} Array of base category objects
 */
export async function fetchBaseCategories() {
  // TODO: Replace with actual API call
  // Example: const response = await fetch('/api/reward-manager/base-categories')
  // return response.json()
  
  // Mock implementation - returns empty array, actual data comes from local state
  return []
}

/**
 * Create a new base category
 * @param {Object} data - The base category data
 * @param {string} data.name - Base category name
 * @param {string} data.slug - URL slug
 * @param {string} data.primaryCategoryId - Parent primary category ID
 * @param {string} data.primaryCategoryName - Parent primary category name
 * @param {string} data.image - Image URL
 * @returns {Promise<Object>} Created base category object
 */
export async function createBaseCategory(data) {
  // TODO: Replace with actual API call
  // Example:
  // const response = await fetch('/api/reward-manager/base-categories', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // })
  // return response.json()
  
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: `RBC-${Date.now()}`,
        ...data,
        products: [],
      })
    }, 300)
  })
}

/**
 * Update an existing base category
 * @param {string} id - Base category ID
 * @param {Object} data - Updated base category data
 * @returns {Promise<Object>} Updated base category object
 */
export async function updateBaseCategory(id, data) {
  // TODO: Replace with actual API call
  // Example:
  // const response = await fetch(`/api/reward-manager/base-categories/${id}`, {
  //   method: 'PUT',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // })
  // return response.json()
  
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, ...data })
    }, 300)
  })
}

/**
 * Delete a base category
 * @param {string} id - Base category ID to delete
 * @returns {Promise<void>}
 */
export async function deleteBaseCategory(id) {
  // TODO: Replace with actual API call
  // Example:
  // await fetch(`/api/reward-manager/base-categories/${id}`, {
  //   method: 'DELETE'
  // })
  
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve()
    }, 300)
  })
}
