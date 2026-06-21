import React from 'react'
import { Link } from 'react-router-dom';

export default function Notfound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 page-bg transition-colors duration-300">
      <div className="max-w-md w-full card glass p-8 text-center shadow-2xl relative overflow-hidden animate-fade-in-up">
        
        {/* Floating gradient top accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-500 to-indigo-500" />
        
        {/* Animated Icon Container */}
        <div className="w-20 h-20 bg-violet-100 dark:bg-violet-950/40 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-violet-500 dark:text-violet-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>

        <h1 className="text-7xl font-extrabold font-poppins text-gray-800 dark:text-white leading-none">
          404
        </h1>
        
        <h2 className="mt-4 text-xl font-bold font-poppins text-gray-700 dark:text-gray-200">
          Page Not Found
        </h2>
        
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link 
            to="/" 
            className="w-full sm:w-auto btn-gradient px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md focus:outline-none"
          >
            Go Back Home
          </Link>
          <a 
            href="#" 
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  )
}
