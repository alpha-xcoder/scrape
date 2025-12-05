import React, { useState } from 'react'
import { csvAPI } from '../api/api'

function CSVDownload({ csvData }) {
  const [downloading, setDownloading] = useState(false)

  const downloadCSV = async () => {
    if (!csvData || !csvData.data || csvData.data.length === 0) {
      alert('No data available to download')
      return
    }

    setDownloading(true)
    try {
      const csvContent = await csvAPI.downloadCSV(csvData)
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      
      link.setAttribute('href', url)
      link.setAttribute('download', `data_${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      alert('Failed to download CSV file')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-5">
      <button
        onClick={downloadCSV}
        disabled={!csvData || !csvData.data || csvData.data.length === 0 || downloading}
        className={`w-full font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg ${
          csvData && csvData.data && csvData.data.length > 0 && !downloading
            ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white hover:scale-105 hover:shadow-xl active:scale-95'
            : 'bg-gray-700/30 text-gray-500 cursor-not-allowed'
        }`}
      >
        <div className="flex items-center justify-center space-x-2">
          {downloading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Downloading...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download CSV</span>
            </>
          )}
        </div>
      </button>
      <div className={`rounded-lg p-4 ${
        csvData && csvData.data && csvData.data.length > 0
          ? 'bg-green-500/10'
          : 'bg-gray-700/30'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <svg className={`w-4 h-4 ${csvData && csvData.data && csvData.data.length > 0 ? 'text-green-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className={`text-xs font-semibold uppercase tracking-wider ${
              csvData && csvData.data && csvData.data.length > 0 ? 'text-green-400' : 'text-gray-500'
            }`}>
              Data Status
            </span>
          </div>
          {csvData && csvData.data && csvData.data.length > 0 && (
            <span className="bg-green-500/20 text-green-300 text-xs font-bold px-2 py-1 rounded-lg">
              Ready
            </span>
          )}
        </div>
        <p className={`text-sm font-medium ${
          csvData && csvData.data && csvData.data.length > 0 ? 'text-green-300' : 'text-gray-400'
        }`}>
          {csvData && csvData.data && csvData.data.length > 0
            ? `${csvData.data.length} ${csvData.data.length === 1 ? 'row' : 'rows'} available for download`
            : 'No data available. Upload a CSV file first.'}
        </p>
      </div>
    </div>
  )
}

export default CSVDownload

