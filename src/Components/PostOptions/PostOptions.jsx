import React, { useState, useRef, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import api from '../../services/api'

export default function PostOptions({ id, initialBody, initialImage }) {
  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      body: initialBody || ''
    }
  })
  
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [previewUrl, setPreviewUrl] = useState(initialImage || null)
  const [isUpdating, setIsUpdating] = useState(false)
  const fileInput = useRef()
  const dropdownRef = useRef()

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (file) {
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)
    }
  }

  async function handleUpdate(obj) {
    try {
      setIsUpdating(true)
      let formData = new FormData()
      formData.append('body', obj.body)
      if (fileInput.current?.files?.[0]) {
        formData.append('image', fileInput.current.files[0])
      }
      await api.put(`/posts/${id}`, formData)
      toast.success('Post updated!')
      setModalOpen(false)
      setTimeout(() => {
        window.location.reload()
      }, 500)
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Failed to update post')
    } finally {
      setIsUpdating(false)
    }
  }

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this post?")) return
    try {
      await api.delete(`/posts/${id}`)
      toast.success('Post deleted')
      setTimeout(() => {
        window.location.reload()
      }, 500)
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Failed to delete post')
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* Three dots trigger */}
      <button 
        onClick={() => setDropdownOpen(!dropdownOpen)} 
        className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
        type="button"
      >
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 3">
          <path d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-1 w-36 rounded-2xl shadow-xl glass z-50 overflow-hidden py-1 border border-violet-100 dark:border-violet-950 animate-fade-in-up">
          <button 
            onClick={() => {
              setModalOpen(true)
              setDropdownOpen(false)
            }}
            className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-violet-500/10 hover:text-violet-500 dark:hover:text-violet-400 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 text-blue-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
            </svg>
            Edit Post
          </button>
          <button 
            onClick={() => {
              handleDelete()
              setDropdownOpen(false)
            }}
            className="w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/10 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
            Delete Post
          </button>
        </div>
      )}

      {/* Edit Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg card glass overflow-hidden shadow-2xl p-6 animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800/60 mb-4">
              <h3 className="text-lg font-bold font-poppins text-gray-800 dark:text-white">
                Edit Post
              </h3>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 pl-1">
                  Post Content
                </label>
                <textarea 
                  {...register('body')} 
                  rows="4"
                  className="input-field py-2.5 resize-none w-full" 
                  placeholder="What's on your mind...?"
                />
              </div>

              {/* Upload & Preview */}
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 pl-1">
                  Image Attachment
                </label>
                
                {previewUrl && (
                  <div className="relative rounded-xl overflow-hidden mb-3 border border-gray-100 dark:border-gray-800">
                    <img src={previewUrl} className="w-full max-h-40 object-cover" alt="Post attachment preview" />
                    <button 
                      type="button" 
                      onClick={() => {
                        setPreviewUrl(null)
                        if (fileInput.current) fileInput.current.value = ""
                      }}
                      className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-black/80 rounded-full text-white cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}

                <label htmlFor="modal-dropzone-file" className="flex items-center gap-2 px-4 py-2 border border-violet-200 dark:border-violet-900/50 hover:bg-violet-50/20 dark:hover:bg-violet-950/10 rounded-xl cursor-pointer transition-all w-fit">
                  <svg className="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs font-semibold text-violet-500">Change image</span>
                  <input 
                    ref={fileInput} 
                    onChange={handleFileChange} 
                    id="modal-dropzone-file" 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                  />
                </label>
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-gray-800/60 mt-6">
                <button 
                  type="button" 
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isUpdating}
                  className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  )
}
