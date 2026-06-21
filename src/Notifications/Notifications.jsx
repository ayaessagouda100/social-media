import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => { fetchNotifications() }, [])

  async function fetchNotifications() {
    try {
      setIsLoading(true)
      const { data } = await api.get('/notifications?limit=30')
      const list = data?.data?.notifications || data?.notifications || data?.data || []
      setNotifications(Array.isArray(list) ? list : [])
    } catch (err) {
      console.error('Failed to load notifications:', err?.response?.data || err.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function markAsRead(notifId) {
    try {
      await api.patch(`/notifications/${notifId}/read`)
      setNotifications(prev =>
        prev.map(n => n._id === notifId ? { ...n, read: true } : n)
      )
    } catch {}
  }

  async function markAllRead() {
    try {
      await api.patch('/notifications/read-all')
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
      toast.success('All notifications marked as read')
    } catch (err) {
      toast.error('Failed to mark all as read')
    }
  }

  function timeAgo(dateStr) {
    if (!dateStr) return ''
    const diff = (Date.now() - new Date(dateStr)) / 1000
    if (diff < 60) return 'just now'
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return new Date(dateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  function getNotifIcon(type) {
    const t = (type || '').toLowerCase()
    if (t.includes('like')) return (
      <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      </div>
    )
    if (t.includes('comment') || t.includes('reply')) return (
      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-500/20 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
        </svg>
      </div>
    )
    if (t.includes('share')) return (
      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
        </svg>
      </div>
    )
    return (
      <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
        </svg>
      </div>
    )
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="page-bg min-h-screen pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-violet-500 transition-colors cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
            </button>
            <div>
              <h1 className="text-xl font-bold font-poppins text-gray-800 dark:text-white">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-violet-500 font-medium">{unreadCount} unread</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs font-semibold text-violet-500 hover:text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="card p-4 flex items-center gap-3 animate-fade-in">
                <div className="skeleton w-8 h-8 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-40 rounded" />
                  <div className="skeleton h-3 w-24 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="card p-16 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1">No notifications yet</h3>
            <p className="text-sm text-gray-400 dark:text-gray-500">Interactions on your posts will appear here.</p>
          </div>
        ) : (
          <div className="space-y-2 animate-fade-in">
            {notifications.map(notif => (
              <div
                key={notif._id}
                onClick={() => {
                  if (!notif.read) markAsRead(notif._id)
                  if (notif?.post?._id || notif?.entity?._id) {
                    navigate(`/postsdetails/${notif?.post?._id || notif?.entity?._id}`)
                  }
                }}
                className={`card p-4 flex items-start gap-3 cursor-pointer hover:shadow-md transition-all ${
                  !notif.read
                    ? 'border-l-2 border-violet-500 bg-violet-50/30 dark:bg-violet-500/5'
                    : ''
                }`}
              >
                {/* Icon */}
                {getNotifIcon(notif.type || notif.notificationType)}

                {/* Creator avatar */}
                {notif?.creator?.photo && (
                  <img className="w-8 h-8 rounded-full object-cover flex-shrink-0 -ml-5 mt-0 ring-2 ring-white dark:ring-gray-900" src={notif.creator.photo} alt={notif.creator.name} />
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-gray-200 leading-snug">
                    <span className="font-semibold">{notif?.creator?.name || 'Someone'}</span>
                    {' '}{notif.message || notif.text || notif.type || 'interacted with your post'}
                  </p>
                  <span className="text-[11px] text-gray-400 dark:text-gray-500">{timeAgo(notif.createdAt)}</span>
                </div>

                {!notif.read && (
                  <div className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0 mt-1.5" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
