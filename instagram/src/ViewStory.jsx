import React, { useState,useEffect } from 'react'
import {useNavigate, useParams,Link} from 'react-router-dom'

function ViewStory() {
    const {id}=useParams();
    const[story,setStory]=useState([]);
    const navigate=useNavigate()
    let tot=0

    useEffect(()=> {
        fetch(`http://localhost:3000/story/${id}`).
        then((data)=> data.json()).
        then((data)=> {
            console.log(data);
            setStory(data);
       })
        .catch((err)=> console.log(err));
    },[id]);

    if(id > tot){
        navigate('/');
    }
  return (
    <div>
      {story ? (<div className='d-flex justify-content-center'>
        <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="bi bi-arrow-left"></i></Link>
         <img className='vh-100' src={story.user.profilePic} alt="story"/>
        <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i class="bi bi-arrow-right"></i></Link>
    </div>):(
        <p>Loading</p>
    )
}
</div>
  )
}

export default ViewStory
