import React, { useContext, useEffect, useState } from 'react'
import logo from '../../assets/gradient-logo-template-with-abstract-shape.png'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../Context/UserContext'
import api from '../../services/api'

export default function Navbar({ mode, changeMode }) {
  let { user, setUser } = useContext(UserContext)
  let navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (user) fetchUnreadCount()
  }, [user])

  async function fetchUnreadCount() {
    try {
      const { data } = await api.get('/notifications/unread-count')
      setUnreadCount(data?.data?.count || data?.count || 0)
    } catch {}
  }

  function Logout() {
    localStorage.removeItem('token')
    setUser(null)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <nav className={`fixed w-full z-50 top-0 start-0 transition-all duration-300 ${
      mode === 'dark'
        ? 'bg-[#0f0f14]/90 border-b border-violet-900/40'
        : 'bg-white/80 border-b border-violet-100/60'
    } backdrop-blur-xl shadow-sm`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} className="h-9 w-9 rounded-xl shadow-md group-hover:rotate-6 transition-transform duration-300" alt="Chatify Logo" />
          <span className="font-poppins font-bold text-xl gradient-text select-none">Chatify</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* Notification Bell */}
          {user && (
            <Link
              to="notifications"
              className={`relative p-2 rounded-xl transition-all duration-200 cursor-pointer ${
                mode === 'dark'
                  ? 'bg-violet-500/10 text-gray-300 hover:bg-violet-500/20'
                  : 'bg-violet-50 text-gray-500 hover:bg-violet-100'
              }`}
              title="Notifications"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={changeMode}
            className={`p-2 rounded-xl transition-all duration-200 cursor-pointer ${
              mode === 'dark'
                ? 'bg-violet-500/20 text-yellow-300 hover:bg-violet-500/30'
                : 'bg-violet-50 text-violet-500 hover:bg-violet-100'
            }`}
            title="Toggle theme"
          >
            {mode === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            )}
          </button>

          {user ? (
            /* Logged-in user area */
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div className="avatar-ring flex-shrink-0">
                  <img
                    className="w-9 h-9 rounded-full object-cover"
                    src={user.photo}
                    alt={user.name}
                  />
                </div>
                <div className="hidden sm:block text-left">
                  <p className={`text-sm font-semibold leading-tight ${mode === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                    {user.name}
                  </p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''} ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {/* Dropdown */}
              {menuOpen && (
                <div className={`absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up z-50 ${
                  mode === 'dark'
                    ? 'bg-[#1a1a24] border border-violet-900/40'
                    : 'bg-white border border-violet-100'
                }`}>
                  <div className={`px-4 py-3 border-b ${mode === 'dark' ? 'border-violet-900/30' : 'border-violet-50'}`}>
                    <p className={`text-xs font-medium ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Signed in as</p>
                    <p className={`text-sm font-semibold truncate ${mode === 'dark' ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      to="editprofile"
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        mode === 'dark'
                          ? 'text-gray-300 hover:bg-violet-500/10 hover:text-violet-300'
                          : 'text-gray-700 hover:bg-violet-50 hover:text-violet-600'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                      </svg>
                      Edit Profile
                    </Link>
                    <Link
                      to="notifications"
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        mode === 'dark'
                          ? 'text-gray-300 hover:bg-violet-500/10 hover:text-violet-300'
                          : 'text-gray-700 hover:bg-violet-50 hover:text-violet-600'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                      </svg>
                      Notifications
                      {unreadCount > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{unreadCount > 9 ? '9+' : unreadCount}</span>
                      )}
                    </Link>
                    <Link
                      to="change-password"
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                        mode === 'dark'
                          ? 'text-gray-300 hover:bg-violet-500/10 hover:text-violet-300'
                          : 'text-gray-700 hover:bg-violet-50 hover:text-violet-600'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                      </svg>
                      Change Password
                    </Link>
                    <button
                      onClick={Logout}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                        mode === 'dark'
                          ? 'text-red-400 hover:bg-red-500/10'
                          : 'text-red-500 hover:bg-red-50'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Guest buttons */
            <div className="flex items-center gap-2">
              <Link to="login">
                <button className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  mode === 'dark'
                    ? 'text-gray-300 hover:text-white hover:bg-white/10'
                    : 'text-gray-700 hover:text-violet-600 hover:bg-violet-50'
                }`}>
                  Login
                </button>
              </Link>
              <Link to="register">
                <button className="btn-gradient px-4 py-1.5 rounded-xl text-sm font-medium cursor-pointer">
                  Sign up
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
      )}
    </nav>
  )
}