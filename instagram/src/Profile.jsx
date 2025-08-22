import React from 'react'
import { use } from 'react';
import axios from 'axios'
import { useState, useEffect } from 'react';

function Profile() {

    const [profile,setProfile]=useState(null);
    const [followers,setFollowers] = useState([]);
    
    const handleUnfollow= async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert('unfollowed'))
        .catch(err => console.log(err))
    }
    
    



    useEffect(() => {
        axios.get('http://localhost:3000/profile')
        .then(data => {setProfile(data.data); console.log(data)})
        .catch(err => console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data => {setFollowers(data.data)
        console.log(data)})
        .catch(err => console.log(err))
    },[])

    function HandleOnChange(e) {
        setProfile(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleUpdate =async () => {
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log("Updated"))
        .catch(err => console.log(err))
    }


  return (
    <div>
       { profile ? (
        <div className='m-3'>
            <img src={profile.profilePic} className='profile rounded-circle'/>
            <h5>{profile.username}</h5>

            <input type="text" 
                    value={profile.username}
                    name="username"
                    className='form-control my-4'
                    onChange={HandleOnChange}
            />

            <input type="text"
                    name="profile_pic"
                    value={profile.profilePic}
                    className='form-control'
                    onChange={HandleOnChange}
            />

            <button onClick= {handleUpdate} className='btn btn-primary my-4'>
                Update
            </button>
        </div>
       ):(
        <div>Loading</div>
       )}

       {followers.length > 0 ? (
        followers.map(follower =>(
           <div key={follower.id} className='d-flex my-3'>
             {follower.username} 
             <button  className='btn btn-secondary ms-auto' onClick={() =>{handleUnfollow(follower.id)}} >Unfollow</button>
            </div>

        ))
       ):(
            <div>loading followers</div>

        )
       }
    </div>
  )
}

export default Profile
