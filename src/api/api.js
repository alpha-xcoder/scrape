// API Service with dummy data
// In production, replace these with actual API calls

// Dummy CSV data storage
let dummyCSVData = null

// Dummy prompt groups storage - each prompt has multiple versions
let dummyPromptGroups = [
  {
    id: 1,
    promptText: 'Search for products in electronics category',
    versions: [
      {
        id: 1,
        version: 1,
        prompt: 'Search for products in electronics category',
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        version: 2,
        prompt: 'Find all electronic products with price below $500',
        createdAt: new Date().toISOString(),
      }
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    promptText: 'Find users with admin role',
    versions: [
      {
        id: 3,
        version: 1,
        prompt: 'Find users with admin role',
        createdAt: new Date().toISOString(),
      }
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    promptText: 'Get all active orders from last month',
    versions: [
      {
        id: 4,
        version: 1,
        prompt: 'Get all active orders from last month',
        createdAt: new Date().toISOString(),
      },
      {
        id: 5,
        version: 2,
        prompt: 'Retrieve all active orders from the previous month with status pending',
        createdAt: new Date().toISOString(),
      },
      {
        id: 6,
        version: 3,
        prompt: 'Show all active orders from last month with total amount greater than $100',
        createdAt: new Date().toISOString(),
      }
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    promptText: 'List all customers from New York',
    versions: [
      {
        id: 7,
        version: 1,
        prompt: 'List all customers from New York',
        createdAt: new Date().toISOString(),
      }
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    promptText: 'Search inventory items with low stock',
    versions: [
      {
        id: 8,
        version: 1,
        prompt: 'Search inventory items with low stock',
        createdAt: new Date().toISOString(),
      },
      {
        id: 9,
        version: 2,
        prompt: 'Find all inventory items where stock is less than 10 units',
        createdAt: new Date().toISOString(),
      }
    ],
    createdAt: new Date().toISOString(),
  }
]

// Dummy search results data
const dummySearchResults = {
  'Enter your search prompt here...': [
    { id: 1, name: 'Item 1', category: 'Category A', value: 100, date: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Item 2', category: 'Category B', value: 200, date: '2024-01-16', status: 'Pending' },
    { id: 3, name: 'Item 3', category: 'Category A', value: 150, date: '2024-01-17', status: 'Active' },
    { id: 4, name: 'Item 4', category: 'Category C', value: 300, date: '2024-01-18', status: 'Completed' },
    { id: 5, name: 'Item 5', category: 'Category B', value: 250, date: '2024-01-19', status: 'Active' },
  ],
  'search products': [
    { id: 1, product: 'Product A', price: 99.99, stock: 50, category: 'Electronics', rating: 4.5 },
    { id: 2, product: 'Product B', price: 149.99, stock: 30, category: 'Fashion', rating: 4.2 },
    { id: 3, product: 'Product C', price: 79.99, stock: 100, category: 'Home', rating: 4.8 },
  ],
  'find users': [
    { id: 1, username: 'john_doe', email: 'john@example.com', role: 'Admin', lastLogin: '2024-01-20' },
    { id: 2, username: 'jane_smith', email: 'jane@example.com', role: 'User', lastLogin: '2024-01-19' },
    { id: 3, username: 'bob_wilson', email: 'bob@example.com', role: 'User', lastLogin: '2024-01-18' },
  ],
}

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// CSV API
export const csvAPI = {
  // Upload CSV
  uploadCSV: async (file) => {
    await delay(500) // Simulate API call
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const text = event.target.result
          const lines = text.split('\n').filter(line => line.trim())
          const headers = lines[0].split(',').map(h => h.trim())
          const data = lines.slice(1).map(line => {
            const values = line.split(',')
            return headers.reduce((obj, header, index) => {
              obj[header] = values[index]?.trim() || ''
              return obj
            }, {})
          }).filter(row => Object.values(row).some(val => val !== ''))
          
          dummyCSVData = { headers, data, uploadedAt: new Date().toISOString() }
          resolve(dummyCSVData)
        } catch (error) {
          reject(new Error('Failed to parse CSV file'))
        }
      }
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    })
  },

  // Get CSV data
  getCSVData: async () => {
    await delay(300)
    return dummyCSVData
  },

  // Download CSV
  downloadCSV: async (data) => {
    await delay(200)
    const headers = data.headers || Object.keys(data.data[0])
    const csvContent = [
      headers.join(','),
      ...data.data.map(row => 
        headers.map(header => {
          const value = row[header] || ''
          return `"${value.toString().replace(/"/g, '""')}"`
        }).join(',')
      )
    ].join('\n')
    return csvContent
  },
}

// Prompt API
export const promptAPI = {
  // Get all prompt groups
  getAllPromptGroups: async () => {
    await delay(300)
    return dummyPromptGroups.map(group => ({
      id: group.id,
      promptText: group.promptText,
      versionCount: group.versions.length,
      latestVersion: group.versions[group.versions.length - 1],
      createdAt: group.createdAt,
    }))
  },

  // Get prompt group by ID
  getPromptGroup: async (groupId) => {
    await delay(200)
    return dummyPromptGroups.find(g => g.id === groupId) || null
  },

  // Get current/latest version of a prompt group
  getCurrentPrompt: async (groupId) => {
    await delay(200)
    const group = dummyPromptGroups.find(g => g.id === groupId)
    if (!group) return null
    return group.versions[group.versions.length - 1]
  },

  // Get all versions of a prompt group
  getPromptVersions: async (groupId) => {
    await delay(200)
    const group = dummyPromptGroups.find(g => g.id === groupId)
    return group ? group.versions : []
  },

  // Create new prompt group
  createPromptGroup: async (promptText) => {
    await delay(400)
    const maxId = dummyPromptGroups.length > 0 
      ? Math.max(...dummyPromptGroups.map(g => g.id))
      : 0
    const newGroup = {
      id: maxId + 1,
      promptText: promptText,
      versions: [
        {
          id: 1,
          version: 1,
          prompt: promptText,
          createdAt: new Date().toISOString(),
        }
      ],
      createdAt: new Date().toISOString(),
    }
    dummyPromptGroups.push(newGroup)
    return newGroup
  },

  // Update prompt (creates new version for existing group)
  updatePrompt: async (groupId, newPrompt) => {
    await delay(400)
    const group = dummyPromptGroups.find(g => g.id === groupId)
    if (!group) return null
    
    const latestVersion = group.versions[group.versions.length - 1]
    const newVersion = {
      id: latestVersion.id + 1,
      version: latestVersion.version + 1,
      prompt: newPrompt,
      createdAt: new Date().toISOString(),
    }
    group.versions.push(newVersion)
    group.promptText = newPrompt // Update group text to latest
    return newVersion
  },

  // Get prompt by version
  getPromptByVersion: async (groupId, version) => {
    await delay(200)
    const group = dummyPromptGroups.find(g => g.id === groupId)
    if (!group) return null
    return group.versions.find(v => v.version === version) || null
  },
}

// Search API
export const searchAPI = {
  // Search data by prompt
  searchByPrompt: async (prompt) => {
    await delay(800) // Simulate search delay
    
    // Find matching results or return default
    const lowerPrompt = prompt.toLowerCase()
    for (const [key, results] of Object.entries(dummySearchResults)) {
      if (lowerPrompt.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerPrompt)) {
        return results
      }
    }
    
    // Return default results if no match
    return dummySearchResults['Enter your search prompt here...']
  },

  // Get search results with pagination
  getSearchResults: async (prompt, page = 1, limit = 10) => {
    await delay(600)
    const allResults = await searchAPI.searchByPrompt(prompt)
    const start = (page - 1) * limit
    const end = start + limit
    return {
      data: allResults.slice(start, end),
      total: allResults.length,
      page,
      limit,
      totalPages: Math.ceil(allResults.length / limit),
    }
  },
}

export default {
  csvAPI,
  promptAPI,
  searchAPI,
}


