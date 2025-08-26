'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* HMCTS Logo Image */}
        <div className={`mb-8 transform transition-all duration-1000 ${mounted ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
          <div className="mx-auto w-32 h-32 flex items-center justify-center">
                    <div className="hidden w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">LOGO</span>
            </div>
          </div>
        </div>

        {/* Main Title - Arial Font */}
        <div className={`mb-6 transform transition-all duration-1200 delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="font-arial text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-wide leading-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            HMCTS Official Communication Network
          </h1>
        </div>

        {/* Optional subtitle - can be removed if too much */}
        <div className={`mb-8 transform transition-all duration-1200 delay-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        {/* Status Indicator */}
        <div className={`flex items-center justify-center gap-3 mb-8 transform transition-all duration-1200 delay-700 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-300 font-medium" style={{ fontFamily: 'Arial, sans-serif' }}>System Operational</span>
        </div>
      </div>

      {/* Background Animation */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gray-800 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-700"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-1000"></div>
      </div>
    </main>
  )
}
