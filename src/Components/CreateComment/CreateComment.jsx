import { useContext } from 'react'
import { UserContext } from './../../Context/UserContext';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function CreateComment({postId}) {
    let { user } = useContext(UserContext)
    let { register, handleSubmit } = useForm()
    async function handleComment(obj) {
        console.log(user);
        
        let { data } = await axios.post('https://linked-posts.routemisr.com/comments', {content:obj.content,post:postId}, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        if (data?.message == 'success') {
            toast.success('Comment added')
            setTimeout(() => {
                window.location.reload()
            }, 500)
        }
    }
    return (<>
        <form onSubmit={handleSubmit(handleComment)} className='bg-white rounded-xl p-5'>
            <div className='flex py-3 justify-between pb-4 items-center'>
                <img className="w-12  h-12  rounded-full" src={user?.photo} alt="Rounded avatar" />
                <input {...register('content')} className='w-full rounded-2xl bg-gray-200 px-5 py-3' placeholder={`Comment as ${user.name}`} ></input>
            </div>
            <button type='submit' className='w-full text-white bg-violet-500 hover:bg-violet-700 focus:ring-4 focus:ring-violet-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-violet-600 dark:hover:bg-violet-700 focus:outline-none dark:focus:ring-violet-800'>ِAdd Comment</button>
        </form> </>)


}
