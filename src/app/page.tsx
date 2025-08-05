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
        {/* Crown Symbol */}
        <div className={`mb-8 transform transition-all duration-1000 ${mounted ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
          <div className="mx-auto w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
            <svg className="w-12 h-12 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L8 8h8l-4-6zm-1 8v12h2V10h-2zm-3 0l-2 12h2l2-12H8zm8 0l2 12h2l-2-12h-2z"/>
            </svg>
          </div>
        </div>

        {/* Main Title - Official Government Font */}
        <div className={`mb-6 transform transition-all duration-1200 delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-wide leading-tight">
            HMCTS OFFICIAL COMMUNICATION NETWORK
          </h1>
        </div>

        {/* Optional subtitle - can be removed if too much */}
        <div className={`mb-8 transform transition-all duration-1200 delay-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        {/* Status Indicator */}
        <div className={`flex items-center justify-center gap-3 mb-8 transform transition-all duration-1200 delay-700 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="font-inter text-green-300 font-medium">System Operational</span>
        </div>

        {/* Footer */}
        <div className={`mt-16 transform transition-all duration-1200 delay-900 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="border-t border-gray-700 pt-8">
            <p className="font-inter text-gray-400 text-sm">
              Secure Government Communications Portal
            </p>
            <p className="font-inter text-gray-500 text-xs mt-2">
              © {new Date().getFullYear()} Her Majesty's Courts and Tribunals Service
            </p>
          </div>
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
