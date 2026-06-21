import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import CreatePost from '../CreatePost/CreatePost';
import PostOptions from '../PostOptions/PostOptions';
import { UserContext } from '../../Context/UserContext';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function Home() {
  const { user } = useContext(UserContext)
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [suggestionsLoading, setSuggestionsLoading] = useState(true)
  const [likesModalPostId, setLikesModalPostId] = useState(null)

  useEffect(() => {
    getAllPosts()
    getSuggestions()
  }, [])

  async function getAllPosts() {
    try {
      const { data } = await api.get('/posts?limit=50')
      if (data?.success || data?.message === 'success') {
        setPosts(data?.data?.posts || data?.posts || [])
      }
    } catch (err) {
      console.error('Failed to fetch posts:', err?.response?.data || err.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function getSuggestions() {
    try {
      setSuggestionsLoading(true)
      const { data } = await api.get('/users/suggestions')
      const list = data?.data?.users || data?.suggestions || data?.data || []
      setSuggestions(Array.isArray(list) ? list : [])
    } catch (err) {
      console.error('Failed to fetch suggestions:', err?.response?.data || err.message)
    } finally {
      setSuggestionsLoading(false)
    }
  }

  return (
    <div className="page-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-12">
        <div className="flex gap-6 items-start">

          {/* ── Main Feed ─────────────────────────────────── */}
          <main className="flex-1 min-w-0 space-y-5">
            <CreatePost onPostCreated={getAllPosts} />

            {isLoading ? (
              /* Skeleton cards */
              <div className="space-y-5">
                {[1, 2, 3].map(i => (
                  <div key={i} className="card p-5 animate-fade-in">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="skeleton w-11 h-11 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <div className="skeleton h-3.5 w-32 rounded" />
                        <div className="skeleton h-3 w-20 rounded" />
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="skeleton h-3.5 w-full rounded" />
                      <div className="skeleton h-3.5 w-4/5 rounded" />
                    </div>
                    <div className="skeleton h-48 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="card p-12 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">No posts yet</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Be the first to share something!</p>
              </div>
            ) : (
              <div className="space-y-5 stagger">
                {posts.map((post) => (
                  <PostCard key={post._id} post={post} currentUser={user} onRefresh={getAllPosts} onOpenLikes={setLikesModalPostId} />
                ))}
              </div>
            )}
          </main>

          {/* ── Sidebar ───────────────────────────────────── */}
          <aside className="w-72 flex-shrink-0 hidden lg:block space-y-4 sticky top-24">
            {/* User profile card */}
            {user && (
              <div className="card p-5 animate-slide-in-right">
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar-ring">
                    <img src={user.photo} className="w-12 h-12 rounded-full object-cover" alt={user.name} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white text-sm">{user.name}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">@{user.username || user.name?.toLowerCase().replace(' ','')}</p>
                  </div>
                </div>
                <Link to="editprofile">
                  <button className="w-full btn-ghost rounded-xl py-2 text-sm font-medium">
                    Edit Profile
                  </button>
                </Link>
              </div>
            )}

            {/* Suggested users card */}
            <div className="card p-5 animate-slide-in-right" style={{ animationDelay: '0.05s' }}>
              <h4 className="font-semibold text-gray-700 dark:text-gray-200 text-sm mb-3">Suggestions for you</h4>
              {suggestionsLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between gap-2 animate-fade-in">
                      <div className="flex items-center gap-2">
                        <div className="skeleton w-8 h-8 rounded-full" />
                        <div className="space-y-1.5">
                          <div className="skeleton h-2.5 w-20 rounded" />
                          <div className="skeleton h-2 w-12 rounded" />
                        </div>
                      </div>
                      <div className="skeleton h-6 w-12 rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : suggestions.length === 0 ? (
                <p className="text-xs text-gray-400 dark:text-gray-500 py-1">No suggestions available</p>
              ) : (
                <div className="space-y-3">
                  {suggestions.slice(0, 5).map(sugUser => (
                    <SuggestionItem key={sugUser._id} sugUser={sugUser} />
                  ))}
                </div>
              )}
            </div>

            {/* App info card */}
            <div className="card p-5 animate-slide-in-right" style={{ animationDelay: '0.1s' }}>
              <h4 className="font-semibold text-gray-700 dark:text-gray-200 text-sm mb-3">About Chatify</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                A social platform to connect, share moments, and engage with your community.
              </p>
              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700/50">
                <p className="text-xs text-gray-400 dark:text-gray-500">© 2025 Aya Essa</p>
              </div>
            </div>
          </aside>

        </div>
      </div>
      
      {likesModalPostId && (
        <LikesModal postId={likesModalPostId} onClose={() => setLikesModalPostId(null)} />
      )}
    </div>
  )
}

/* ── Post Card Component ──────────────────────────────────────── */
function PostCard({ post, currentUser, onRefresh, onOpenLikes }) {
  const { body, _id, image, user: postUser, createdAt } = post
  const name = postUser?.name || 'Unknown'
  const photo = postUser?.photo || ''
  const userPostId = postUser?._id
  const userLoginId = currentUser?._id
  const isOwner = userPostId === userLoginId

  // ── Like state ──────────────────────────────────────────────
  const initLikes = post?.likes || []
  const initLiked = Array.isArray(initLikes)
    ? initLikes.some(l => (l?._id || l) === userLoginId)
    : false
  const [liked, setLiked] = useState(initLiked)
  const [likesCount, setLikesCount] = useState(
    Array.isArray(initLikes) ? initLikes.length : (post?.likesCount ?? 0)
  )
  const [likeLoading, setLikeLoading] = useState(false)

  // ── Bookmark state ──────────────────────────────────────────
  const [bookmarked, setBookmarked] = useState(false)
  const [bookmarkLoading, setBookmarkLoading] = useState(false)

  // ── Comment state ───────────────────────────────────────────
  const [commentsOpen, setCommentsOpen] = useState(true)
  const [comments, setComments] = useState([])
  const [commentsCount, setCommentsCount] = useState(post?.comments?.length ?? 0)
  const [commentsLoaded, setCommentsLoaded] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    loadComments()
  }, [])

  function timeAgo(dateStr) {
    if (!dateStr) return ''
    const diff = (Date.now() - new Date(dateStr)) / 1000
    if (diff < 60) return 'just now'
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return new Date(dateStr).toLocaleDateString()
  }

  // ── Like toggle ─────────────────────────────────────────────
  async function handleLike() {
    if (likeLoading) return
    try {
      setLikeLoading(true)
      setLiked(prev => !prev)
      setLikesCount(prev => liked ? prev - 1 : prev + 1)
      await api.put(`/posts/${_id}/like`)
    } catch (err) {
      // Revert on error
      setLiked(prev => !prev)
      setLikesCount(prev => liked ? prev + 1 : prev - 1)
      console.error('Like failed:', err)
    } finally {
      setLikeLoading(false)
    }
  }

  // ── Bookmark toggle ─────────────────────────────────────────
  async function handleBookmark() {
    if (bookmarkLoading) return
    try {
      setBookmarkLoading(true)
      setBookmarked(prev => !prev)
      await api.put(`/posts/${_id}/bookmark`)
    } catch (err) {
      setBookmarked(prev => !prev)
      console.error('Bookmark failed:', err)
    } finally {
      setBookmarkLoading(false)
    }
  }

  // ── Share ───────────────────────────────────────────────────
  async function handleShare() {
    try {
      await api.post(`/posts/${_id}/share`)
      if (onRefresh) onRefresh()
    } catch (err) {
      console.error('Share failed:', err)
    }
  }

  // ── Comments ────────────────────────────────────────────────
  async function loadComments() {
    if (commentsLoaded) return
    try {
      const { data } = await api.get(`/posts/${_id}/comments`)
      const list = data?.data?.comments || data?.comments || data?.data || []
      const arr = Array.isArray(list) ? list : []
      setComments(arr)
      setCommentsCount(arr.length)
      setCommentsLoaded(true)
    } catch {
      setCommentsLoaded(true)
    }
  }

  function toggleComments() {
    if (!commentsOpen) loadComments()
    setCommentsOpen(prev => !prev)
  }

  async function handleAddComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return
    try {
      setIsSubmitting(true)
      await api.post(`/posts/${_id}/comments`, { content: commentText.trim() })
      setCommentText('')
      const { data } = await api.get(`/posts/${_id}/comments`)
      const list = data?.data?.comments || data?.comments || data?.data || []
      const arr = Array.isArray(list) ? list : []
      setComments(arr)
      setCommentsCount(arr.length)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <article className="card post-card-accent overflow-hidden animate-fade-in-up">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="avatar-ring flex-shrink-0">
              <img className="w-10 h-10 rounded-full object-cover" src={photo} alt={name} />
            </div>
            <div>
              <p className="font-semibold text-gray-800 dark:text-white text-sm leading-tight">{name}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{timeAgo(createdAt)}</p>
            </div>
          </div>
          {isOwner && <PostOptions id={_id} initialBody={body} initialImage={image} />}
        </div>

        {/* Body */}
        {body && (
          <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mb-3">{body}</p>
        )}

        {/* Image */}
        {image && (
          <div className="rounded-xl overflow-hidden mb-3 bg-gray-100 dark:bg-gray-800/50">
            <img src={image} className="w-full object-contain max-h-[500px]" alt="Post" />
          </div>
        )}

        {/* ── Action Bar ───────────────────────────────────────── */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700/50">
          <div className="flex items-center gap-1">

            {/* Like */}
            <button
              onClick={handleLike}
              disabled={likeLoading}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer group ${
                liked
                  ? 'text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-500/10'
                  : 'text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform group-hover:scale-110 ${liked ? 'scale-110' : ''}`} viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={liked ? 0 : 1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
              {likesCount > 0 ? (
                <span
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpenLikes(_id)
                  }}
                  className="hover:underline font-semibold cursor-pointer px-0.5"
                  title="View Likes"
                >
                  {likesCount}
                </span>
              ) : (
                <span>0</span>
              )}
            </button>

            {/* Comment */}
            <button
              onClick={toggleComments}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer group ${
                commentsOpen
                  ? 'text-violet-500 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10'
                  : 'text-gray-400 dark:text-gray-500 hover:text-violet-500 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
              </svg>
              <span>{commentsCount > 0 ? commentsCount : ''}</span>
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-gray-400 dark:text-gray-500 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all cursor-pointer group"
              title="Share post"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
              </svg>
            </button>

            {/* Bookmark */}
            <button
              onClick={handleBookmark}
              disabled={bookmarkLoading}
              className={`flex items-center px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer group ${
                bookmarked
                  ? 'text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'
                  : 'text-gray-400 dark:text-gray-500 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10'
              }`}
              title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 group-hover:scale-110 transition-transform ${bookmarked ? 'scale-110' : ''}`} viewBox="0 0 24 24" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={bookmarked ? 0 : 1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
              </svg>
            </button>
          </div>

          <Link
            to={`/postsdetails/${_id}`}
            className="flex items-center gap-1.5 text-xs font-medium text-violet-500 hover:text-violet-600 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
          >
            View post
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* ── Inline Comments Section ─────────────────────── */}
        {commentsOpen && (
          <div className="mt-4 space-y-3 animate-fade-in">

            {/* Inline comment input */}
            <form onSubmit={handleAddComment} className="flex items-center gap-2">
              {currentUser?.photo && (
                <img className="w-7 h-7 rounded-full object-cover flex-shrink-0 ring-2 ring-violet-300/40" src={currentUser.photo} alt={currentUser.name} />
              )}
              <div className="relative flex-1">
                <input
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  className="input-field pr-10 w-full text-xs py-2"
                  placeholder={`Comment as ${currentUser?.name || 'you'}...`}
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  disabled={isSubmitting || !commentText.trim()}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-violet-500 hover:text-violet-600 disabled:opacity-30 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                    </svg>
                  )}
                </button>
              </div>
            </form>

            {/* Comments list */}
            {comments.length > 0 ? (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {comments.map(comment => (
                  <HomeCommentCard
                    key={comment._id}
                    comment={comment}
                    postId={_id}
                    currentUser={currentUser}
                    postOwnerId={postUser?._id}
                    onRefresh={loadComments}
                    timeAgo={timeAgo}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-center text-gray-400 dark:text-gray-500 py-2">No comments yet. Be the first!</p>
            )}
          </div>
        )}

      </div>
    </article>
  )
}

/* ── Suggestion Item Component ────────────────────────────────── */
function SuggestionItem({ sugUser }) {
  const [followed, setFollowed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleFollow = () => {
    setLoading(true)
    setTimeout(() => {
      setFollowed(true)
      setLoading(false)
      import('react-hot-toast').then(({ default: toast }) => {
        toast.success(`Followed ${sugUser.name}`)
      })
    }, 400)
  }

  return (
    <div className="flex items-center justify-between gap-2 animate-fade-in">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="avatar-ring flex-shrink-0 p-0.5">
          <img src={sugUser.photo} className="w-8 h-8 rounded-full object-cover" alt={sugUser.name} />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-800 dark:text-white text-xs truncate leading-tight">{sugUser.name}</p>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">@{sugUser.username || sugUser.name?.toLowerCase().replace(/\s+/g,'')}</p>
        </div>
      </div>
      <button
        onClick={handleFollow}
        disabled={followed || loading}
        className={`px-3 py-1 text-[11px] font-semibold rounded-lg transition-all flex-shrink-0 cursor-pointer ${
          followed
            ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-default'
            : 'btn-gradient text-white hover:opacity-90'
        }`}
      >
        {loading ? '...' : followed ? 'Following' : 'Follow'}
      </button>
    </div>
  )
}

/* ── Likes Modal Component ────────────────────────────────────── */
function LikesModal({ postId, onClose }) {
  const [likes, setLikes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchLikes() {
      try {
        setLoading(true)
        const { data } = await api.get(`/posts/${postId}/likes`)
        const list = data?.data?.likes || data?.likes || data?.data || []
        setLikes(Array.isArray(list) ? list : [])
      } catch (err) {
        console.error('Failed to fetch likes:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchLikes()
  }, [postId])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-sm card overflow-hidden shadow-2xl animate-scale-in">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 dark:text-white text-base">Liked By</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 max-h-80 overflow-y-auto">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3">
                  <div className="skeleton w-8 h-8 rounded-full" />
                  <div className="skeleton h-3 w-28 rounded" />
                </div>
              ))}
            </div>
          ) : likes.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-sm text-gray-500 dark:text-gray-400">No likes yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {likes.map(likeUser => {
                const userName = likeUser?.name || 'Unknown'
                const userPhoto = likeUser?.photo || ''
                const userUsername = likeUser?.username || userName?.toLowerCase().replace(/\s+/g,'')
                return (
                  <div key={likeUser?._id} className="flex items-center gap-3">
                    <div className="avatar-ring p-0.5 flex-shrink-0">
                      <img src={userPhoto} className="w-8 h-8 rounded-full object-cover" alt={userName} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-800 dark:text-white text-xs truncate leading-tight">{userName}</p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">@{userUsername}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Home Comment Card Component ───────────────────────────────── */
function HomeCommentCard({ comment, postId, currentUser, postOwnerId, onRefresh, timeAgo }) {
  const commentId = comment._id
  const isCommentOwner = comment?.commentCreator?._id === currentUser?._id
  const isPostOwner = postOwnerId === currentUser?._id
  const canDelete = isCommentOwner || isPostOwner

  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment?.content || '')
  const [editLoading, setEditLoading] = useState(false)

  async function handleDelete() {
    if (!window.confirm('Delete this comment?')) return
    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`)
      toast.success('Comment deleted')
      onRefresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete comment')
    }
  }

  async function handleUpdate(e) {
    e.preventDefault()
    if (!editContent.trim()) return
    try {
      setEditLoading(true)
      await api.put(`/posts/${postId}/comments/${commentId}`, { content: editContent.trim() })
      toast.success('Comment updated')
      setIsEditing(false)
      onRefresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update comment')
    } finally {
      setEditLoading(false)
    }
  }

  return (
    <div className="flex gap-2.5 items-start animate-fade-in group/comment py-1">
      <img
        className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-0.5"
        src={comment?.commentCreator?.photo}
        alt={comment?.commentCreator?.name}
      />
      <div className="bg-gray-50 dark:bg-gray-800/40 rounded-xl px-3 py-2 flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xs font-semibold text-gray-800 dark:text-white truncate">
              {comment?.commentCreator?.name}
            </span>
            <span className="text-[9px] text-gray-400 dark:text-gray-500 flex-shrink-0">{timeAgo(comment?.createdAt)}</span>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover/comment:opacity-100 transition-opacity flex-shrink-0">
            {isCommentOwner && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-gray-400 hover:text-violet-500 transition-colors p-0.5 rounded cursor-pointer"
                title="Edit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                </svg>
              </button>
            )}
            {canDelete && (
              <button
                onClick={handleDelete}
                className="text-gray-400 hover:text-red-500 transition-colors p-0.5 rounded cursor-pointer"
                title="Delete"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleUpdate} className="mt-1 space-y-1.5">
            <input
              value={editContent}
              onChange={e => setEditContent(e.target.value)}
              className="input-field text-xs py-1 px-2 w-full"
              required
              disabled={editLoading}
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false)
                  setEditContent(comment?.content || '')
                }}
                className="px-2 py-0.5 text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-lg cursor-pointer"
                disabled={editLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-2 py-0.5 text-[10px] btn-gradient rounded-lg cursor-pointer"
                disabled={editLoading || !editContent.trim()}
              >
                Save
              </button>
            </div>
          </form>
        ) : (
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed break-words">
            {comment?.content}
          </p>
        )}
      </div>
    </div>
  )
}
