import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchAPI } from '../api/api'

function DataView() {
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState('')
  const [promptVersion, setPromptVersion] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const storedPrompt = localStorage.getItem('currentPrompt')
    const storedVersion = localStorage.getItem('currentPromptVersion')
    
    if (storedPrompt) setPrompt(storedPrompt)
    if (storedVersion) setPromptVersion(storedVersion)
    
    // Fetch data from API
    if (storedPrompt) {
      setLoading(true)
      searchAPI.searchByPrompt(storedPrompt)
        .then(results => {
          setData(results)
          setLoading(false)
        })
        .catch(error => {
          console.error('Error fetching data:', error)
          setLoading(false)
        })
    }
  }, [])

  const handleBack = () => {
    navigate('/')
  }

  if (loading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center relative bg-gray-900"
        style={{
          backgroundImage: `url(/bg-image.jpeg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"></div>
        <div className="text-center relative z-10 animate-fade-in">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Loading data...</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen relative bg-gray-900"
      style={{
        backgroundImage: `url(/bg-image.jpeg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-md"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-gray-800/40 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-5 animate-slide-in-left">
                <button
                  onClick={handleBack}
                  className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110 bg-gray-700/30 hover:bg-gray-700/50 p-2.5 rounded-xl"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Data View</h1>
                    <p className="text-xs text-gray-400 mt-0.5">Analyze your search results</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 animate-slide-in-right">
                <div className="bg-gray-700/40 px-4 py-2.5 rounded-lg">
                  <span className="text-xs text-gray-400 block">Total Records</span>
                  <span className="text-lg font-bold text-orange-400">{data.length}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-8 py-10">
          {/* Prompt Info */}
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 mb-8 shadow-lg animate-slide-in-up">
            <div className="flex items-start justify-between mb-6 pb-6 border-b border-gray-700/30">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Prompt Version</span>
                    <p className="text-2xl font-bold text-white mt-1">v{promptVersion}</p>
                  </div>
                </div>
              </div>
              <div className="bg-orange-500/15 px-4 py-2 rounded-lg">
                <span className="text-xs text-orange-300 font-medium">Active</span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Prompt Content</span>
              </div>
              <p className="text-gray-100 bg-gray-700/40 p-5 rounded-xl leading-relaxed text-base font-medium">
                {prompt}
              </p>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden animate-scale-in">
            <div className="px-8 py-5 border-b border-gray-700/30 bg-gray-800/40">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Search Results</h2>
                  <span className="bg-gray-700/40 text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">
                    {data.length} {data.length === 1 ? 'result' : 'results'}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Last updated: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              {data.length > 0 ? (
                <table className="w-full">
                  <thead className="bg-gray-800/50">
                    <tr>
                      {Object.keys(data[0]).map((key, idx) => (
                        <th
                          key={key}
                          className="px-8 py-4 text-left text-xs font-bold text-gray-200 uppercase tracking-widest animate-fade-in"
                          style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                          <div className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                            <span>{key}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-gray-800/20 divide-y divide-gray-700/30">
                    {data.map((row, index) => (
                      <tr 
                        key={index} 
                        className="hover:bg-gray-700/30 transition-all duration-200 animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        {Object.values(row).map((value, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-8 py-5 whitespace-nowrap text-sm text-gray-200 font-medium"
                          >
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">•</span>
                              <span className="truncate max-w-xs">{value || <span className="text-gray-500 italic">N/A</span>}</span>
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="px-8 py-16 text-center bg-gray-800/20">
                  <div className="w-16 h-16 bg-gray-700/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-lg font-medium">No data available</p>
                  <p className="text-gray-500 text-sm mt-2">Try searching with a different prompt</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default DataView

