import React from 'react'

export default function Footer() {
  return (
    <footer className="w-full py-6 mt-12 border-t border-violet-100 dark:border-violet-900/30 bg-white/40 dark:bg-transparent backdrop-blur-xs transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-left">
          © {new Date().getFullYear()} <span className="font-semibold text-violet-500">Chatify</span>. All Rights Reserved.
        </p>
        <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center sm:text-right">
          Designed with ❤️ by Aya Essa
        </p>
      </div>
    </footer>
  )
}
