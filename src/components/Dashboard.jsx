import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CSVUpload from './CSVUpload'
import CSVDownload from './CSVDownload'
import { csvAPI, promptAPI } from '../api/api'

function Dashboard() {
  const navigate = useNavigate()
  const [csvData, setCsvData] = useState(null)
  const [promptGroups, setPromptGroups] = useState([])
  const [selectedGroupId, setSelectedGroupId] = useState(null)
  const [selectedPrompt, setSelectedPrompt] = useState(null)
  const [promptVersions, setPromptVersions] = useState([])
  const [currentVersion, setCurrentVersion] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editPrompt, setEditPrompt] = useState('')
  const [saving, setSaving] = useState(false)
  const [showPromptList, setShowPromptList] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userEmail')
    navigate('/login')
  }

  useEffect(() => {
    csvAPI.getCSVData().then(data => {
      if (data) setCsvData(data)
    })
    promptAPI.getAllPromptGroups().then(groups => {
      setPromptGroups(groups)
      if (groups.length > 0) {
        const firstGroup = groups[0]
        setSelectedGroupId(firstGroup.id)
        loadPromptGroup(firstGroup.id)
      }
    })
  }, [])

  const loadPromptGroup = async (groupId) => {
    const group = await promptAPI.getPromptGroup(groupId)
    if (group) {
      setPromptVersions(group.versions)
      const current = group.versions[group.versions.length - 1]
      setCurrentVersion(current)
      setSelectedPrompt(current)
      setEditPrompt(current.prompt)
    }
  }

  useEffect(() => {
    if (selectedGroupId) {
      loadPromptGroup(selectedGroupId)
    }
  }, [selectedGroupId])

  const handleChangePrompt = async () => {
    if (isEditing) {
      setSaving(true)
      try {
        const updated = await promptAPI.updatePrompt(selectedGroupId, editPrompt)
        if (updated) {
          await loadPromptGroup(selectedGroupId)
          // Refresh prompt groups list
          const groups = await promptAPI.getAllPromptGroups()
          setPromptGroups(groups)
        }
        setIsEditing(false)
      } catch (error) {
        alert('Failed to update prompt')
      } finally {
        setSaving(false)
      }
    } else {
      setEditPrompt(selectedPrompt?.prompt || '')
      setIsEditing(true)
    }
  }


  const handleViewData = () => {
    if (selectedPrompt) {
      localStorage.setItem('currentPrompt', selectedPrompt.prompt)
      localStorage.setItem('currentPromptVersion', selectedPrompt.version.toString())
      localStorage.setItem('currentPromptGroupId', selectedGroupId.toString())
      navigate('/data')
    }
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
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
                  <p className="text-xs text-gray-400 mt-0.5">Manage your data and prompts</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 animate-slide-in-right">
                <div className="bg-gray-700/40 px-4 py-2.5 rounded-lg w-[200px] flex justify-between items-center">
                  <span className="text-xs text-gray-400 block">Data Status</span>
                  <span className="text-lg font-bold text-green-400">
                    {csvData && csvData.data && csvData.data.length > 0 ? 'Active' : 'Empty'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-gray-700/40 hover:bg-gray-700/60 text-gray-300 hover:text-white px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-8 py-10">
          {/* Top Row: Import, Export, Current Version */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* CSV Upload Section */}
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg animate-slide-in-up hover:bg-gray-800/40 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white tracking-tight">Upload CSV</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Import your data files</p>
                </div>
              </div>
              <CSVUpload onUpload={setCsvData} />
            </div>

            {/* CSV Download Section */}
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg animate-slide-in-up animate-delay-100 hover:bg-gray-800/40 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white tracking-tight">Download CSV</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Export your data files</p>
                </div>
              </div>
              <CSVDownload csvData={csvData} />
            </div>

            {/* Prompt Count Section */}
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg animate-slide-in-up animate-delay-200 hover:bg-gray-800/40 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white tracking-tight">Prompts</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Total prompt groups</p>
                </div>
              </div>
              <div 
                className="text-center cursor-pointer"
                onClick={() => setShowPromptList(!showPromptList)}
              >
                <div className="bg-purple-500/15 rounded-xl p-6 mb-4 hover:bg-purple-500/20 transition-all duration-200">
                  <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider block mb-2">Total Prompts</span>
                  <p className="text-4xl font-bold text-white">{promptGroups.length}</p>
                </div>
                <div className="bg-gray-700/30 rounded-lg px-3 py-2 inline-block">
                  <span className="text-xs text-purple-300 font-semibold flex items-center justify-center space-x-1">
                    <span>Click to {showPromptList ? 'hide' : 'view'} prompts</span>
                    <svg className={`w-4 h-4 transition-transform duration-200 ${showPromptList ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Prompt List - Shown when clicked */}
          {showPromptList && (
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg mb-10 animate-slide-in-up">
              <div className="flex items-center space-x-2 mb-6">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                <span className="text-lg font-semibold text-white">All Prompts ({promptGroups.length})</span>
              </div>
              
              {/* Prompt List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {promptGroups.map((group) => (
                  <div
                    key={group.id}
                    onClick={() => {
                      setSelectedGroupId(group.id)
                      setShowPromptList(false)
                    }}
                    className={`p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedGroupId === group.id
                        ? 'bg-purple-500/20 border-2 border-purple-500/50'
                        : 'bg-gray-700/30 hover:bg-gray-700/40'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm mb-2 line-clamp-2">{group.promptText}</p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-400">Versions:</span>
                          <span className="text-xs font-bold text-purple-300">{group.versionCount}</span>
                        </div>
                      </div>
                      {selectedGroupId === group.id && (
                        <div className="bg-purple-500/30 px-2 py-1 rounded-lg ml-2">
                          <span className="text-xs text-purple-300 font-semibold">Active</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected Prompt Content Section - Only shows when editing */}
          {selectedPrompt && isEditing && (
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg animate-slide-in-up animate-delay-300">
              <div className="flex items-start gap-8">
                {/* Left Side - Prompt Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-4">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                      Current Version: v{selectedPrompt.version}
                    </span>
                  </div>
                  <textarea
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    className="w-full p-5 bg-gray-700/40 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition-all duration-200 placeholder-gray-500 font-medium text-base leading-relaxed"
                    rows="6"
                    placeholder="Enter your prompt..."
                  />
                </div>

                {/* Right Side - Buttons */}
                <div className="flex flex-col space-y-3 w-48">
                  <button
                    onClick={handleChangePrompt}
                    disabled={saving}
                    className={`w-full font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg ${
                      saving
                        ? 'bg-gray-700/30 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:scale-105 hover:shadow-xl active:scale-95'
                    }`}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      {saving ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Save</span>
                        </>
                      )}
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEditPrompt(selectedPrompt.prompt)
                    }}
                    className="w-full bg-gray-700/40 hover:bg-gray-700/60 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95 shadow-lg"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>Cancel</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons Section - Shows when prompt is selected but not editing */}
          {selectedPrompt && !isEditing && (
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 shadow-lg animate-slide-in-up animate-delay-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-500/15 rounded-xl p-4">
                    <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider block mb-1">Version</span>
                    <p className="text-2xl font-bold text-white">v{selectedPrompt.version}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-1">Selected Prompt</span>
                    <p className="text-sm font-medium text-white">Click Edit to view content</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleChangePrompt}
                    disabled={saving || !selectedPrompt}
                    className="bg-gray-700/40 hover:bg-gray-700/60 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95 shadow-lg flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={handleViewData}
                    disabled={!selectedPrompt}
                    className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95 shadow-lg flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>View Data</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard

