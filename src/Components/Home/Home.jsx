import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import CreatePost from '../CreatePost/CreatePost';
import PostOptions from '../PostOptions/PostOptions';
import { UserContext } from '../../Context/UserContext';

export default function Home() {
  let { user } = useContext(UserContext)
  let [posts, setPosts] = useState([])
  useEffect(() => {
    getAllPosts()
  }, [])
  async function getAllPosts() {
    let { data } = await axios.get('https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt', {
      headers: {
        token: localStorage.getItem('token')
      }

    })
    if (data.message == 'success') {
      setPosts(data.posts)
      console.log(data)
    }
  }
  return <>
    <div className='w-1/2 mx-auto pt-20'>
      <CreatePost />
      {posts.map((post) => {
        let { body, _id, image, user: { name, photo }, createdAt, comments } = post
        let userPostId = post.user._id
        let userLoginId = user._id
        return <div key={_id} className='cardItem my-5 p-5 rounded-3xl bg-white'>
          <div className='cardBody'>
            <div className='flex justify-between'> <div className=" cardItem-Avatar">
              <div className="flex items-center gap-4">
                <img className="w-10 h-10 rounded-full" src={photo} />
                <div className="font-medium dark:text-white">
                  <div>{name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
              {userPostId == userLoginId && <PostOptions id={_id} />}
            </div>
            <p className='py-5'>{body}</p>
            <img src={image} className='w-full rounded-2xl mb-2' alt="" />
          </div>
          <div className='cardFooter'>
            <div className='flex justify-between'>
              <h2>{comments.length} comments</h2>
              <Link to={'/postsdetails/' + _id} className='text-blue-600'> see post details</Link>
            </div>
          </div>
          {comments.length > 0 && <div className='bg-gray-200 rounded-2xl p-4 my-4'>
            <div className=" cardItem-Avatar">
              <div className="flex items-center gap-4">
                <img className="w-10 h-10 rounded-full" src={comments[comments.length - 1].commentCreator.photo} />
                <div className="font-medium dark:text-white">
                  <div>{comments[comments.length - 1].commentCreator.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(comments[comments.length - 1].createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
            <h3>{comments[comments.length - 1].content}</h3>
          </div>}
        </div>
      })}
    </div>
  </>

}
