import React, { useContext, useRef, useState } from 'react'
import { UserContext } from './../../Context/UserContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function CreatePost({ onPostCreated }) {
  const { user } = useContext(UserContext)
  const { register, handleSubmit, reset } = useForm()
  const fileInput = useRef()
  const [preview, setPreview] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  function clearImage() {
    setPreview(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  async function handlePost(value) {
    try {
      setIsSubmitting(true)
      const formData = new FormData()
      formData.append('body', value.body)
      if (fileInput.current?.files?.[0]) {
        formData.append('image', fileInput.current.files[0])
      }
      await api.post('/posts', formData)
      toast.success('Post created!')
      reset()
      clearImage()
      if (onPostCreated) onPostCreated()
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Failed to create post')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="card post-card-accent overflow-hidden">
      <form onSubmit={handleSubmit(handlePost)} className="p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="avatar-ring flex-shrink-0 mt-0.5">
            <img
              className="w-10 h-10 rounded-full object-cover"
              src={user?.photo}
              alt="You"
            />
          </div>
          <textarea
            {...register('body')}
            rows={2}
            className="flex-1 resize-none bg-gray-50 dark:bg-gray-800/50 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 border border-gray-100 dark:border-gray-700/50 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 transition-all"
            placeholder="What's on your mind?"
          />
        </div>

        {/* Image preview */}
        {preview && (
          <div className="relative mb-4 rounded-xl overflow-hidden">
            <img src={preview} className="w-full max-h-56 object-cover" alt="Preview" />
            <button
              type="button"
              onClick={clearImage}
              className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700/50">
          <label
            htmlFor="post-image"
            className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-violet-500 dark:hover:text-violet-400 cursor-pointer transition-colors px-3 py-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-500/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            Photo
          </label>
          <input
            ref={fileInput}
            id="post-image"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-gradient px-6 py-2 rounded-xl text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Posting...
              </span>
            ) : 'Post'}
          </button>
        </div>
      </form>
    </div>
  )
}
