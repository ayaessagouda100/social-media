import React, { useContext, useRef } from 'react'
import { UserContext } from './../../Context/UserContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import axios from 'axios'

export default function CreatePost() {
    let { user } = useContext(UserContext)
    let { register, handleSubmit } = useForm()
    let fileInput = useRef()
    async function handlePost(value) {
        let formData = new FormData()
        formData.append('body', value.body)
        formData.append('image', fileInput.current.files[0])
        let { data } = await axios.post('https://linked-posts.routemisr.com/posts', formData, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        if (data.message === 'success') {
            toast.success('Post Created')
            setTimeout(() => {
                window.location.reload()
            }, 500)
        }
    }
    return (<>
        <form onSubmit={handleSubmit(handlePost)} className='bg-white rounded-xl p-5'>
            <h2 className=' border-b capitalize mb-3'>post something</h2>
            <div className='flex py-3 justify-between pb-4 items-center'>
                <img className="w-12  h-12  rounded-full" src={user?.photo} alt="Rounded avatar" />
                <input {...register('body')} className='w-[82%] rounded-4xl rounded-pill bg-gray-200 px-5 py-3' placeholder="What's on your mind..?"></input>
                <label htmlFor="image"><i className="fa-solid text-violet-500 fa-2xl fa-image"></i></label>
                <input ref={fileInput} id='image' hidden type="file" />
            </div>
            <button type='submit' className='w-full text-white bg-violet-500 hover:bg-violet-700 focus:ring-4 focus:ring-violet-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-violet-600 dark:hover:bg-violet-700 focus:outline-none dark:focus:ring-violet-800'>Create Post</button>
        </form> </>)
}
