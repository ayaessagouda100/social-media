import { useContext } from 'react'
import img from "../../assets/copyPngtree—gradient wave curve material_5614319.png"
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'
import toast from 'react-hot-toast'
import { UserContext } from '../../Context/UserContext'

const schema = z.object({
  email: z.string().nonempty('email is required').email('invalid email address'),
  password: z.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'Password must include at least 1 letter, 1 number, 1 special character, and 1 uppercase letter'),
})

export default function Login() {
 let {getUserData}= useContext(UserContext)
  let nav = useNavigate()
  let { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })
  async function handleLogin(data) {
    let response = await axios.post("https://linked-posts.routemisr.com/users/signin", data).catch((err) => {
      toast.error(err.response.data.error)
    })
    if (response?.data?.message == 'success') {
       localStorage.setItem("token", response.data.token);
      toast.success('Login sucess')
      await getUserData()
      nav('/')
    }
  }
  return (
    <>
      <div className="flex flex-col lg:flex-row justify-center  items-center min-h-screen gap-x-10 px-5 pt-5 ">
        <div className="w-1/3 flex flex-column  flex-wrap justify-center">
          <h1 className='text-center font-head  text-3xl lg:text-6xl text-violet-400 mb-5'>Welcome back</h1>
          <img src={img} alt="img" className="w-3/4" />
        </div>

        <form onSubmit={handleSubmit(handleLogin)} className="max-w-sm  w-1/2 ">
          <h2 className='text-xl  lg:text-2xl text-violet-400  m-3 '>Login</h2>
          <div className="mb-5">
            <input
              {...register('email')}
              type="email"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2.5"
              placeholder="Enter Your Email"
            />
            {errors.email && <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.email.message}
            </p>}
          </div>
          <div className="mb-5">
            <input
              {...register('password')}
              type="password"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2.5"
              placeholder="Enter Your Password"
            />
            {errors.password && <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.password.message}
            </p>}
          </div>

          <button
            type="submit"
            className="text-white bg-violet-500 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
          >
            Login
          </button>
          <h2 className='mt-6 text-gray-600'>Don't have an accout? <a href="/register" className='text-violet-600'>Register.. </a></h2>
        </form>
      </div>
    </>

  )
}


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiNjg5MTFiNTRmY2YwMzNjOGI4MGZhMjM3IiwiaWF0IjoxNzU0MzQwNDI0fQ.lrRLlsI4jpWlOXHQVM7nN8RFZ5Pl3rSmmGMSA_4TuHc