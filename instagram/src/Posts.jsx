import React, { useEffect } from 'react'
import {useState} from 'react'

function Posts() {
  const[posts,setPosts]=useState([]);

  useEffect(()=>
{
    fetch('http://localhost:3000/posts').
    then((res) => res.json()).
    then((data => setPosts(data))).
    catch(err=> console.log(err))
},[]);
  return (
    <div className='d-flex justify-content-center'>
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <div className='my-3' key={post.id}>
                <div className='d-flex'>
                    <img className="dp rounded-circle" src={post.user.profilePic} alt="dp" />
                    <h5>{post.user.username}</h5>
                </div>
                <img className="image" src={post.imageUrl} alt=""/>
                <div>
                  <i className="bi bi-suit-heart"></i>
                  <i class="bi bi-chat"></i>
                  <i class="bi bi-send"></i>
                </div>
                <div>
                  <b>{post.likes} Likes</b>
                </div>
                <div>
                  {post.caption}
                </div>
            </div>

          ))}
        </div>
        ) : (
        <div>
            Loading
        </div>
        )}
    </div>
    
  )
}

export default Posts
