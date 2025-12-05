// API Service with dummy data
// In production, replace these with actual API calls

// Dummy CSV data storage
let dummyCSVData = null

// Dummy prompt versions storage
let dummyPrompts = [
  {
    id: 1,
    version: 1,
    prompt: 'Enter your search prompt here...',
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
  // Get current prompt
  getCurrentPrompt: async () => {
    await delay(200)
    const latest = dummyPrompts[dummyPrompts.length - 1]
    return latest
  },

  // Get all prompt versions
  getAllPrompts: async () => {
    await delay(300)
    return dummyPrompts
  },

  // Update prompt (creates new version)
  updatePrompt: async (newPrompt) => {
    await delay(400)
    const latest = dummyPrompts[dummyPrompts.length - 1]
    const newVersion = {
      id: latest.id + 1,
      version: latest.version + 1,
      prompt: newPrompt,
      createdAt: new Date().toISOString(),
    }
    dummyPrompts.push(newVersion)
    return newVersion
  },

  // Get prompt by version
  getPromptByVersion: async (version) => {
    await delay(200)
    return dummyPrompts.find(p => p.version === version) || null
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


