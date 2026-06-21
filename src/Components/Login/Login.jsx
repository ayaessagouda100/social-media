import { useContext } from 'react'
import img from "../../assets/copyPngtree—gradient wave curve material_5614319.png"
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'
import toast from 'react-hot-toast'
import { UserContext } from '../../Context/UserContext'
import api from '../../services/api'

const schema = z.object({
  email: z.string().nonempty('Email is required').email('Invalid email address'),
  password: z.string().nonempty('Password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'Password must include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character (min 8 chars)'),
})

export default function Login() {
  let { getUserData } = useContext(UserContext)
  let nav = useNavigate()
  let { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })

  async function handleLogin(data) {
    try {
      let response = await api.post('/users/signin', data)
      if (response?.data?.success || response?.data?.message === 'success' || response?.data?.message === 'signed in successfully') {
        localStorage.setItem('token', response.data.token || response.data.data?.token)
        toast.success('Welcome back!')
        await getUserData()
        nav('/')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.response?.data?.error || 'Login failed')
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
              Welcome Back
            </h1>
            <p className="text-violet-100 max-w-sm text-sm lg:text-base mb-8 font-light">
              Log in to your Chatify account to catch up with friends, react to posts, and share new moments.
            </p>
            <img src={img} alt="decorative vector" className="w-2/3 md:w-3/4 max-w-xs animate-pulse opacity-90 transition-transform duration-500 hover:scale-105" />
          </div>
        </div>

        {/* Right column - Login form */}
        <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-center bg-white/40 dark:bg-transparent">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white font-poppins">
              Login to Chatify
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
            
            {/* Email */}
            <div>
              <input
                {...register('email')}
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
                {...register('password')}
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

            {/* Remember Me & Forgot Password placeholders (optional layout enhancements) */}
            <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-violet-500 hover:underline">Forgot password?</a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-gradient py-3 rounded-xl font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 mt-4"
            >
              Sign In
            </button>
          </form>

          {/* Don't have an account */}
          <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-violet-500 hover:underline font-semibold">
              Register
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
}