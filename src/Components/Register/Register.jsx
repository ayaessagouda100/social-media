import React from 'react'
import img from "../../assets/copyPngtree—gradient wave curve material_5614319.png"
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'
import toast from 'react-hot-toast'
import api from '../../services/api'

const schema = z.object({
  name: z.string().nonempty('Name is required').min(3, 'Minimum 3 characters').max(15, 'Maximum 15 characters'),
  email: z.string().nonempty('Email is required').email('Invalid email address'),
  password: z.string().nonempty('Password is required').regex(/^(?=.*[A-Za-z])(?=.*[0-9]).{6,}$/, 'Password must be at least 6 characters and contain at least 1 letter and 1 number'),
  rePassword: z.string().nonempty('Please confirm your password'),
  gender: z.string().regex(/^(male|female)$/i, 'Gender is invalid').nonempty('Gender is required'),
  dateOfBirth: z.coerce.date().refine((value) => {
    let nowDate = new Date().getFullYear()
    let dateOfBirth = value.getFullYear()
    return (nowDate - dateOfBirth) >= 15
  }, 'You must be at least 15 years old'),
}).refine((data) => data.password === data.rePassword, {
  message: 'Passwords do not match',
  path: ['rePassword']
})

export default function Register() {
  let navigate = useNavigate()
  let { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })

  async function handleRegister(data) {
    try {
      let response = await api.post('/users/signup', data)
      if (response?.data?.success || response?.data?.message === 'success' || response?.data?.message === 'account created') {
        toast.success('Account created successfully! Please login.')
        navigate('/login')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 page-bg transition-colors duration-300">
      <div className="max-w-4xl w-full glass rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-stretch animate-fade-in-up">
        
        {/* Left column - Visual banner */}
        <div className="w-full md:w-1/2 auth-gradient p-8 md:p-12 flex flex-col justify-center items-center text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] z-0" />
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="font-poppins font-bold text-4xl lg:text-5xl mb-4 tracking-tight drop-shadow-md">
              Join Chatify
            </h1>
            <p className="text-violet-100 max-w-sm text-sm lg:text-base mb-8 font-light">
              Connect with friends, share your thoughts, and stay updated with the latest moments around the world.
            </p>
            <img src={img} alt="decorative vector" className="w-2/3 md:w-3/4 max-w-xs animate-pulse opacity-90 transition-transform duration-500 hover:scale-105" />
          </div>
        </div>

        {/* Right column - Registration form */}
        <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-center bg-white/40 dark:bg-transparent">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white font-poppins">
              Create an Account
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Fill in your details below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
            
            {/* Name */}
            <div>
              <input
                {...register("name")}
                type="text"
                className="input-field"
                placeholder="Full Name"
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                {...register("email")}
                type="email"
                className="input-field"
                placeholder="Email Address"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                {...register("password")}
                type="password"
                className="input-field"
                placeholder="Password"
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Repeat Password */}
            <div>
              <input
                {...register("rePassword")}
                type="password"
                className="input-field"
                placeholder="Confirm Password"
              />
              {errors.rePassword && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.rePassword.message}
                </p>
              )}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 pl-1">
                Date of Birth
              </label>
              <input
                {...register("dateOfBirth")}
                type="date"
                className="input-field"
              />
              {errors.dateOfBirth && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.dateOfBirth.message}
                </p>
              )}
            </div>

            {/* Gender */}
            <div className="py-1">
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 pl-1">
                Gender
              </label>
              <div className="flex gap-6 items-center">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 dark:text-gray-300">
                  <input
                    {...register("gender")}
                    value="male"
                    type="radio"
                    className="w-4 h-4 text-violet-600 border-gray-300 focus:ring-violet-500 dark:bg-gray-700 dark:border-gray-600"
                    defaultChecked
                  />
                  <span>Male</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 dark:text-gray-300">
                  <input
                    {...register("gender")}
                    value="female"
                    type="radio"
                    className="w-4 h-4 text-violet-600 border-gray-300 focus:ring-violet-500 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span>Female</span>
                </label>
              </div>
              {errors.gender && (
                <p className="text-xs text-red-500 mt-1 pl-2 font-medium">
                  {errors.gender.message}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="w-4 h-4 rounded text-violet-600 border-gray-300 focus:ring-violet-500"
                />
              </div>
              <label htmlFor="terms" className="ml-2 text-xs text-gray-600 dark:text-gray-400">
                I agree to the <a href="#" className="text-violet-500 hover:underline font-semibold">Terms and Conditions</a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-gradient py-3 rounded-xl font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 mt-4"
            >
              Sign Up
            </button>
          </form>

          {/* Already have an account */}
          <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-500 hover:underline font-semibold">
              Log In
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
}
