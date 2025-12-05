import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { promptAPI } from '../api/api'

function PromptVersioning() {
  const navigate = useNavigate()
  const [promptVersion, setPromptVersion] = useState(1)
  const [prompt, setPrompt] = useState('Enter your search prompt here...')
  const [isEditing, setIsEditing] = useState(false)
  const [editPrompt, setEditPrompt] = useState(prompt)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    // Load current prompt from API
    promptAPI.getCurrentPrompt().then(currentPrompt => {
      if (currentPrompt) {
        setPrompt(currentPrompt.prompt)
        setPromptVersion(currentPrompt.version)
        setEditPrompt(currentPrompt.prompt)
      }
    })
  }, [])

  const handleChangePrompt = async () => {
    if (isEditing) {
      setSaving(true)
      try {
        const updated = await promptAPI.updatePrompt(editPrompt)
        setPrompt(updated.prompt)
        setPromptVersion(updated.version)
        setIsEditing(false)
      } catch (error) {
        alert('Failed to update prompt')
      } finally {
        setSaving(false)
      }
    } else {
      setEditPrompt(prompt)
      setIsEditing(true)
    }
  }

  const handleViewData = () => {
    // Store prompt data in localStorage to pass to data view
    localStorage.setItem('currentPrompt', prompt)
    localStorage.setItem('currentPromptVersion', promptVersion.toString())
    navigate('/data')
  }

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-gray-700/60 to-gray-700/40 rounded-lg p-5 border-2 border-gray-600/50 animate-fade-in shadow-inner">
        <div className="mb-4 pb-4 border-b-2 border-gray-600/50">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Version</span>
              <p className="text-2xl font-bold text-white mt-1 transition-all duration-300">
                v{promptVersion}
              </p>
            </div>
            <div className="bg-purple-500/20 border border-purple-500/30 px-3 py-1.5 rounded-lg">
              <span className="text-xs text-purple-300 font-semibold">Active</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Prompt Content</span>
          </div>
          {isEditing ? (
            <textarea
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              className="w-full p-4 bg-gray-800/80 text-white border-2 border-purple-500/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400 resize-none animate-scale-in transition-all duration-200 placeholder-gray-500 shadow-inner font-medium"
              rows="5"
              placeholder="Enter your prompt..."
            />
          ) : (
            <p className="text-gray-100 bg-gray-800/60 p-4 rounded-lg border-2 border-gray-600/50 min-h-[120px] animate-fade-in leading-relaxed font-medium shadow-inner">
              {prompt}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col space-y-3">
        <button
          onClick={handleChangePrompt}
          disabled={saving}
          className={`w-full font-semibold py-4 px-6 rounded-lg transition-all duration-200 border-2 shadow-lg ${
            saving 
              ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed border-gray-600/30'
              : isEditing
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:scale-105 hover:shadow-xl active:scale-95 border-green-400/30'
              : 'bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white hover:scale-105 hover:shadow-xl active:scale-95 border-gray-600/50'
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
            ) : isEditing ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Save Prompt</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Change Prompt</span>
              </>
            )}
          </div>
        </button>
        <button
          onClick={handleViewData}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-xl active:scale-95 border-2 border-orange-400/30 shadow-lg"
        >
          <div className="flex items-center justify-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>View Data</span>
          </div>
        </button>
      </div>
    </div>
  )
}

export default PromptVersioning

