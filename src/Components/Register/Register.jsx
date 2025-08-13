import React from 'react'
import img from "../../assets/copyPngtree—gradient wave curve material_5614319.png"
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'
import toast from 'react-hot-toast'



const schema = z.object({
  name: z.string().nonempty('name is required').min(3, 'min 3 letters').max(15, 'max 15 letters'),
  email: z.string().nonempty('email is required').email('invalid email address'),
  password: z.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'Password must include at least 1 letter, 1 number, 1 special character, and 1 uppercase letter'),
  rePassword: z.string().nonempty('rePassword is required'),
  gender: z.string().regex(/^(male|female)$/i, 'gender invalid').nonempty('gender is required'),
  dateOfBirth: z.coerce.date().refine((value) => {
    let nowDate = new Date().getFullYear()
    let dateOfBirth = value.getFullYear()
    return (nowDate - dateOfBirth) >= 15
  }, 'age must be < 15'),

}).refine((data) => data.password == data.rePassword, {
  message: 'password not matching',
  path: ['rePassword']
})


export default function Register() {
  let navigate = useNavigate()
  let { register, handleSubmit, formState: { errors ,touchedFields } } = useForm({
    resolver: zodResolver(schema)

  })
  async function handleRegister(data) {
    let response = await axios.post("https://linked-posts.routemisr.com/users/signup", data).catch((err) => {
      toast.error(err.response.data.error)
    })
    if (response?.data?.message == "success") {
      toast.success('account created')
      navigate("/login")
    }
  }
  return (
    <>
      <div className="pt-10 flex flex-col lg:flex-row justify-center dark:bg-gray-800 items-center min-h-screen gap-x-10 px-5">
        <div className="w-1/3 flex flex-column flex-wrap justify-center">
          <h1 className='text-center font-head pt-30 lg:pt-0 text-3xl md:text-7xl dark:text-white text-violet-400 mb-5'>Welcome</h1>
          <img src={img} alt="img" className="w-3/4" />
        </div>
        <form onSubmit={handleSubmit(handleRegister)} className="max-w-sm w-1/2 dark:text-white pt-5 md:pt-16">
          <div className="mb-5">
            <input
              {...register("name")}
              type="text"
              className="dark-input"
              placeholder="Enter Your Name"
            />
            {errors.name  && touchedFields.name? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.name.message}
            </p>:''}
          </div>

          <div className="mb-5">
            <input
              {...register("email")}
              type="email"
              className="dark-input"
              placeholder="Enter Your Email"
            />
            {errors.email && touchedFields.email? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.email.message}
            </p>:''}
          </div>
          <div className="mb-5">
            <input
              {...register("password")}
              type="password"
              className="dark-input"
              placeholder="Enter Your Password"
            />
            {errors.password && touchedFields.password? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.password.message}
            </p>:''}
          </div>
          <div className="mb-5">
            <input
              {...register("rePassword")}
              type="password"
              className="dark-input"
              placeholder="Repeat Your Password"
            />
            {errors.rePassword && touchedFields.rePassword? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.rePassword.message}
            </p>:''}
          </div>
          <div className="mb-5">
            <input
              {...register("dateOfBirth")}
              type="date"
              className="dark-input dark:text-white"
              placeholder="Date of birth"
            />
            {errors.dateOfBirth && touchedFields.dateOfBirth? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.dateOfBirth.message}
            </p>:''}
          </div>
          <div className='flex items-baseline gap-4'>
            <div className="flex items-center mb-4">
              <input {...register("gender")} value='male' id="radioMale" type="radio" name='gender' defaultChecked className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
              <label htmlFor="radioMale" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-400">Male</label>
            </div>
            <div className="flex items-center">
              <input {...register("gender")} value='female' id="radioFemale" type="radio" name='gender' className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
              <label htmlFor="radioFemale" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-400">Female</label>
            </div>
            {errors.gender && touchedFields.gender? <p className="p-2 pt-0 m-2 text-sm text-red-800  dark:bg-gray-800 dark:text-red-400">
              {errors.gender.message}
            </p>:''}
          </div>
          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-violet-300"
              />
            </div>
            <label htmlFor="terms" className="ms-2 text-sm font-medium dark:text-white text-gray-900">
              I agree with the <a href="#" className="text-violet-600 hover:underline">terms and conditions</a>
            </label>
          </div>
          <button
            type="submit"
            className="text-white bg-violet-500 hover:bg-violet-700 focus:ring-4 focus:outline-none focus:ring-violet-300 font-medium rounded-lg text-sm px-5 mb-5 py-2.5 text-center"
          >
            Register new account
          </button>
        </form>
      </div>
    </>

  )
}
