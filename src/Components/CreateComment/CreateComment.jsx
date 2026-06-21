import { useContext, useState } from 'react'
import { UserContext } from './../../Context/UserContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function CreateComment({ postId, onCommentAdded }) {
  let { user } = useContext(UserContext)
  let { register, handleSubmit, reset } = useForm()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleComment(obj) {
    if (!obj.content || obj.content.trim() === '') {
      toast.error('Comment content cannot be empty')
      return
    }

    try {
      setIsSubmitting(true)
      await api.post(`/posts/${postId}/comments`, { content: obj.content })
      // If no error is thrown, the request succeeded
      toast.success('Comment added!')
      reset()
      if (onCommentAdded) {
        onCommentAdded()
      } else {
        setTimeout(() => {
          window.location.reload()
        }, 500)
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Failed to add comment')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleComment)} className="glass rounded-2xl p-4 mt-4 border border-violet-100 dark:border-violet-900/30">
      <div className="flex gap-3 items-center">
        {user?.photo && (
          <div className="avatar-ring flex-shrink-0">
            <img className="w-8 h-8 rounded-full object-cover" src={user.photo} alt={user.name} />
          </div>
        )}
        <div className="relative flex-grow">
          <input 
            {...register('content')} 
            className="input-field pr-12 w-full" 
            placeholder={`Comment as ${user?.name || 'anonymous'}...`}
            disabled={isSubmitting}
          />
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-violet-500 hover:text-violet-600 dark:text-violet-400 dark:hover:text-violet-300 disabled:opacity-40 transition-colors cursor-pointer"
            title="Post Comment"
          >
            {isSubmitting ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
