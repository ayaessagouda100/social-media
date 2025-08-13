import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import CreateComment from '../Components/CreateComment/CreateComment'

export default function PostsDetails() {
    let { id } = useParams()
    let [post, setPost] = useState(null)
    useEffect(() => {
        getPostDetails()
    }, [])
    async function getPostDetails() {
        let { data } = await axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
        console.log(data.post);
        
        setPost(data.post)
    }
    return (
        <>
            {post && <> <div className='w-2/3 mx-auto pt-20'>
                <div className='cardItem my-5 p-5 rounded-3xl bg-white'>
                    <div className='cardBody'>
                        <div className=" cardItem-Avatar">
                            <div className="flex items-center gap-4">
                                <img className="w-10 h-10 rounded-full" src={post.user.photo} />
                                <div className="font-medium dark:text-white">
                                    <div>{post.user.name}</div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</div>
                                </div>
                            </div>
                        </div>
                        <p className='py-5'>{post.body}</p>
                        <img src={post.image} className='w-full rounded-2xl mb-2' />
                    </div>
                    <div className='cardFooter'>
                        <div className='flex justify-between'>
                            <h2>{post.comments.length} comments</h2>
                        </div>
                    </div>
                    {post.comments.map((comment) => {
                        return <div key={comment._id} className='bg-gray-200 rounded-2xl p-3 my-3'>
                            <div className=" cardItem-Avatar">
                                <div className="flex items-center gap-4">
                                    <img className="w-10 h-10 rounded-full" src={comment.commentCreator.photo} />
                                    <div className="font-medium dark:text-white">
                                        <div>{comment.commentCreator.name}</div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            </div>
                            <h3>{comment.content}</h3>
                        </div>
                    })}
                        <CreateComment postId={post._id}/>
                </div>
            </div>
            </>}
        </>
    )
}
