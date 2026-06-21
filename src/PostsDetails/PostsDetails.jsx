import React, { useContext, useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { UserContext } from '../Context/UserContext'
import toast from 'react-hot-toast'

export default function PostsDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user: currentUser } = useContext(UserContext)

  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Post like state
  const [postLiked, setPostLiked] = useState(false)
  const [postLikesCount, setPostLikesCount] = useState(0)
  const [postLikeLoading, setPostLikeLoading] = useState(false)
  const [likesModalOpen, setLikesModalOpen] = useState(false)

  useEffect(() => { getPostDetails() }, [id])

  async function getPostDetails() {
    try {
      setIsLoading(true)
      const [postRes, commentsRes] = await Promise.allSettled([
        api.get(`/posts/${id}`),
        api.get(`/posts/${id}/comments`)
      ])

      if (postRes.status === 'fulfilled') {
        const data = postRes.value.data
        const postData = data?.data?.post || data?.post || data?.data || null
        setPost(postData)
        // Init likes
        const likes = postData?.likes || []
        setPostLikesCount(Array.isArray(likes) ? likes.length : 0)
        setPostLiked(Array.isArray(likes) ? likes.some(l => (l?._id || l) === currentUser?._id) : false)
      }

      if (commentsRes.status === 'fulfilled') {
        const cData = commentsRes.value.data
        const list = cData?.data?.comments || cData?.comments || cData?.data || []
        setComments(Array.isArray(list) ? list : [])
      }
    } catch (err) {
      console.error('Failed:', err?.response?.data || err.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function refreshComments() {
    try {
      const { data } = await api.get(`/posts/${id}/comments`)
      const list = data?.data?.comments || data?.comments || data?.data || []
      setComments(Array.isArray(list) ? list : [])
    } catch {}
  }

  async function handlePostLike() {
    if (postLikeLoading) return
    try {
      setPostLikeLoading(true)
      setPostLiked(prev => !prev)
      setPostLikesCount(prev => postLiked ? prev - 1 : prev + 1)
      await api.put(`/posts/${id}/like`)
    } catch {
      setPostLiked(prev => !prev)
      setPostLikesCount(prev => postLiked ? prev + 1 : prev - 1)
    } finally {
      setPostLikeLoading(false)
    }
  }

  async function handleAddComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return
    try {
      setIsSubmitting(true)
      await api.post(`/posts/${id}/comments`, { content: commentText.trim() })
      setCommentText('')
      await refreshComments()
      toast.success('Comment added!')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add comment')
    } finally {
      setIsSubmitting(false)
    }
  }

  function timeAgo(dateStr) {
    if (!dateStr) return ''
    const diff = (Date.now() - new Date(dateStr)) / 1000
    if (diff < 60) return 'just now'
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return new Date(dateStr).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="page-bg min-h-screen pt-24 pb-12 transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-violet-500 dark:text-gray-400 dark:hover:text-violet-400 transition-colors cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to feed
        </button>

        {isLoading ? (
          <div className="card p-6 animate-fade-in space-y-4">
            <div className="flex items-center gap-3">
              <div className="skeleton w-11 h-11 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3.5 w-32 rounded" />
                <div className="skeleton h-3 w-20 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="skeleton h-3.5 w-full rounded" />
              <div className="skeleton h-3.5 w-5/6 rounded" />
            </div>
            <div className="skeleton h-60 w-full rounded-2xl" />
          </div>
        ) : !post ? (
          <div className="card p-12 text-center">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Post not found</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">The post you are looking for does not exist or was deleted.</p>
            <Link to="/" className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-medium">Go Home</Link>
          </div>
        ) : (
          <div className="space-y-5">

            {/* ── Post Card ───────────────────────────── */}
            <article className="card post-card-accent overflow-hidden animate-fade-in-up">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar-ring flex-shrink-0">
                    <img className="w-11 h-11 rounded-full object-cover" src={post?.user?.photo} alt={post?.user?.name} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white text-sm">{post?.user?.name}</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{timeAgo(post?.createdAt)}</p>
                  </div>
                </div>

                {post?.body && (
                  <p className="text-gray-700 dark:text-gray-200 text-sm md:text-base leading-relaxed mb-4">{post.body}</p>
                )}

                {post?.image && (
                  <div className="rounded-2xl overflow-hidden mb-4">
                    <img src={post.image} className="w-full max-h-[600px] object-contain bg-gray-100 dark:bg-gray-800/50" alt="Post" />
                  </div>
                )}

                {/* Post action bar */}
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700/50 flex items-center gap-2">
                  {/* Like post */}
                  <button
                    onClick={handlePostLike}
                    disabled={postLikeLoading}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      postLiked
                        ? 'text-red-500 bg-red-50 dark:bg-red-500/10'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill={postLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={postLiked ? 0 : 1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                    </svg>
                    {postLikesCount > 0 ? (
                      <span
                        onClick={(e) => {
                          e.stopPropagation()
                          setLikesModalOpen(true)
                        }}
                        className="hover:underline font-semibold cursor-pointer px-0.5"
                        title="View Likes"
                      >
                        {postLikesCount} {postLiked ? 'Liked' : 'Like'}
                      </span>
                    ) : (
                      <span>0 Like</span>
                    )}
                  </button>

                  <span className="text-gray-300 dark:text-gray-700">·</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                    {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
                  </span>
                </div>
              </div>
            </article>

            {/* ── Comment Composer ────────────────────── */}
            <div className="card p-4">
              <form onSubmit={handleAddComment} className="flex items-center gap-3">
                {currentUser?.photo && (
                  <img className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-violet-300/40" src={currentUser.photo} alt={currentUser.name} />
                )}
                <div className="relative flex-1">
                  <input
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    className="input-field pr-12 w-full"
                    placeholder={`Comment as ${currentUser?.name || 'you'}...`}
                    disabled={isSubmitting}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting || !commentText.trim()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-violet-500 hover:text-violet-600 disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                      </svg>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* ── Comments Stream ─────────────────────── */}
            {comments.length > 0 && (
              <div className="space-y-3 animate-fade-in">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pl-1">
                  Discussion · {comments.length}
                </h4>
                {comments.map(comment => (
                  <CommentCard
                    key={comment._id}
                    comment={comment}
                    postId={id}
                    currentUser={currentUser}
                    postOwnerId={post?.user?._id}
                    onRefresh={refreshComments}
                    timeAgo={timeAgo}
                  />
                ))}
              </div>
            )}
          {likesModalOpen && (
            <LikesModal postId={id} onClose={() => setLikesModalOpen(false)} />
          )}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Comment Card with Like / Delete / Replies ─────────────────── */
function CommentCard({ comment, postId, currentUser, postOwnerId, onRefresh, timeAgo }) {
  const commentId = comment._id
  const isCommentOwner = comment?.commentCreator?._id === currentUser?._id
  const isPostOwner = postOwnerId === currentUser?._id
  const canDelete = isCommentOwner || isPostOwner

  // Like state
  const initLikes = comment?.likes || []
  const [liked, setLiked] = useState(
    Array.isArray(initLikes) ? initLikes.some(l => (l?._id || l) === currentUser?._id) : false
  )
  const [likesCount, setLikesCount] = useState(Array.isArray(initLikes) ? initLikes.length : 0)
  const [likeLoading, setLikeLoading] = useState(false)

  // Replies state
  const [repliesOpen, setRepliesOpen] = useState(false)
  const [replies, setReplies] = useState([])
  const [repliesLoaded, setRepliesLoaded] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [replySubmitting, setReplySubmitting] = useState(false)

  // Edit state
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment?.content || '')
  const [editLoading, setEditLoading] = useState(false)

  async function handleUpdateComment(e) {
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

  async function handleLike() {
    if (likeLoading) return
    try {
      setLikeLoading(true)
      setLiked(p => !p)
      setLikesCount(p => liked ? p - 1 : p + 1)
      await api.put(`/posts/${postId}/comments/${commentId}/like`)
    } catch {
      setLiked(p => !p)
      setLikesCount(p => liked ? p + 1 : p - 1)
    } finally {
      setLikeLoading(false)
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this comment?')) return
    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`)
      toast.success('Comment deleted')
      onRefresh()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete')
    }
  }

  async function loadReplies() {
    if (repliesLoaded) return
    try {
      const { data } = await api.get(`/posts/${postId}/comments/${commentId}/replies`)
      const list = data?.data?.replies || data?.replies || data?.data || []
      setReplies(Array.isArray(list) ? list : [])
      setRepliesLoaded(true)
    } catch {
      setRepliesLoaded(true)
    }
  }

  function toggleReplies() {
    if (!repliesOpen) loadReplies()
    setRepliesOpen(p => !p)
  }

  async function handleAddReply(e) {
    e.preventDefault()
    if (!replyText.trim()) return
    try {
      setReplySubmitting(true)
      await api.post(`/posts/${postId}/comments/${commentId}/replies`, { content: replyText.trim() })
      setReplyText('')
      const { data } = await api.get(`/posts/${postId}/comments/${commentId}/replies`)
      const list = data?.data?.replies || data?.replies || data?.data || []
      setReplies(Array.isArray(list) ? list : [])
      setRepliesLoaded(true)
      setRepliesOpen(true)
    } catch (err) {
      toast.error('Failed to add reply')
    } finally {
      setReplySubmitting(false)
    }
  }

  return (
    <div className="card p-4 animate-fade-in">
      <div className="flex gap-3 items-start">
        <div className="avatar-ring flex-shrink-0 p-0.5">
          <img className="w-8 h-8 rounded-full object-cover" src={comment?.commentCreator?.photo} alt={comment?.commentCreator?.name} />
        </div>
        <div className="flex-grow min-w-0">
          <div className="flex items-center justify-between mb-1 gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-gray-800 dark:text-white text-xs">{comment?.commentCreator?.name}</span>
              <span className="text-[10px] text-gray-400">{timeAgo(comment?.createdAt)}</span>
            </div>
            {/* Edit / Delete actions */}
            <div className="flex items-center gap-1.5">
              {isCommentOwner && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-gray-300 hover:text-violet-500 dark:text-gray-600 dark:hover:text-violet-400 transition-colors cursor-pointer p-1 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-500/10"
                  title="Edit comment"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                  </svg>
                </button>
              )}
              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors cursor-pointer p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
                  title="Delete comment"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleUpdateComment} className="mt-1 space-y-2">
              <input
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="input-field text-xs py-1.5 w-full"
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
                  className="px-2.5 py-1 text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-lg cursor-pointer"
                  disabled={editLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-2.5 py-1 text-[11px] font-medium btn-gradient rounded-lg cursor-pointer"
                  disabled={editLoading || !editContent.trim()}
                >
                  {editLoading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          ) : (
            <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm leading-relaxed break-words mb-2">
              {comment?.content}
            </p>
          )}

          {/* Comment actions */}
          <div className="flex items-center gap-1">
            {/* Like comment */}
            <button
              onClick={handleLike}
              disabled={likeLoading}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                liked ? 'text-red-500 bg-red-50 dark:bg-red-500/10' : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={liked ? 0 : 2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
              {likesCount > 0 && <span>{likesCount}</span>}
            </button>

            {/* Reply toggle */}
            <button
              onClick={toggleReplies}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                repliesOpen ? 'text-violet-500 bg-violet-50 dark:bg-violet-500/10' : 'text-gray-400 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-500/10'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m15 15-6 6m0 0-6-6m6 6V9a6 6 0 0 1 12 0v3" />
              </svg>
              Reply
            </button>
          </div>

          {/* ── Replies section ──────────────────── */}
          {repliesOpen && (
            <div className="mt-3 pl-3 border-l-2 border-violet-100 dark:border-violet-900/40 space-y-2">
              {/* Replies list */}
              {replies.map(reply => (
                <div key={reply._id} className="flex gap-2 items-start">
                  <img className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5" src={reply?.commentCreator?.photo || reply?.user?.photo} alt="" />
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl px-2.5 py-1.5 flex-1 min-w-0">
                    <span className="text-[11px] font-semibold text-gray-800 dark:text-white">{reply?.commentCreator?.name || reply?.user?.name}</span>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 break-words">{reply?.content}</p>
                  </div>
                </div>
              ))}
              {replies.length === 0 && repliesLoaded && (
                <p className="text-[11px] text-gray-400 italic">No replies yet</p>
              )}

              {/* Reply input */}
              <form onSubmit={handleAddReply} className="flex items-center gap-2 pt-1">
                {currentUser?.photo && (
                  <img className="w-6 h-6 rounded-full object-cover flex-shrink-0" src={currentUser.photo} alt="" />
                )}
                <div className="relative flex-1">
                  <input
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    className="input-field pr-8 w-full text-[11px] py-1.5"
                    placeholder="Write a reply..."
                    disabled={replySubmitting}
                  />
                  <button
                    type="submit"
                    disabled={replySubmitting || !replyText.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-violet-500 disabled:opacity-30 cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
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
