import React, { useContext, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { UserContext } from '../Context/UserContext'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function EditProfile() {
  let { user, getUserData } = useContext(UserContext)
  let { register, handleSubmit, watch } = useForm()
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const selectedPhoto = watch('photo')

  useEffect(() => {
    if (selectedPhoto && selectedPhoto.length > 0) {
      const file = selectedPhoto[0]
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)
      
      // Cleanup preview URL on component unmount / change
      return () => URL.revokeObjectURL(objectUrl)
    }
  }, [selectedPhoto])

  async function uploadPhotoProfile(value) {
    if (!value.photo || value.photo.length === 0) {
      toast.error('Please select an image first')
      return
    }

    try {
      setIsUploading(true)
      let formData = new FormData()
      formData.append('photo', value.photo[0])
      
      let { data } = await api.put('/users/upload-photo', formData)
      if (data?.success || data?.message === 'success' || data?.message?.includes('uploaded')) {
        await getUserData()
        toast.success('Profile photo updated successfully!')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Failed to upload photo')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 page-bg transition-colors duration-300 flex items-center justify-center">
      <div className="max-w-md w-full card glass p-8 shadow-2xl relative overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500" />
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold font-poppins text-gray-800 dark:text-white">
            Edit Profile Picture
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Upload a new photo to update your avatar.
          </p>
        </div>

        {/* Current / New Avatar Preview */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="avatar-ring p-1 shadow-lg relative group">
            <img 
              src={previewUrl || user?.photo || 'https://via.placeholder.com/150'} 
              className="w-32 h-32 rounded-full object-cover transition-opacity duration-300 group-hover:opacity-85" 
              alt="Avatar Preview" 
            />
            {isUploading && (
              <div className="absolute inset-0 rounded-full bg-black/45 flex items-center justify-center">
                <svg className="animate-spin h-8 w-8 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
            )}
          </div>
          <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-3">
            {previewUrl ? 'Previewing new image' : 'Current photo'}
          </span>
        </div>

        <form onSubmit={handleSubmit(uploadPhotoProfile)} className="space-y-6">
          <div className="relative">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-violet-300 dark:border-violet-800/60 rounded-2xl cursor-pointer bg-violet-50/20 dark:bg-violet-950/10 hover:bg-violet-50/50 dark:hover:bg-violet-950/20 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                <svg className="w-8 h-8 mb-3 text-violet-500 dark:text-violet-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="mb-1 text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold text-violet-500">Click to upload</span> or drag image</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">PNG, JPG, SVG or GIF (max 5MB)</p>
              </div>
              <input {...register('photo')} id="dropzone-file" type="file" accept="image/*" className="hidden" />
            </label>
          </div>

          <button 
            type="submit" 
            disabled={isUploading}
            className="w-full btn-gradient py-3 rounded-xl font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? 'Uploading...' : 'Save Profile Picture'}
          </button>
        </form>
      </div>
    </div>
  )
}
