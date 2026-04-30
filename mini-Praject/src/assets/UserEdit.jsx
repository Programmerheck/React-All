import React, { useEffect,useState } from 'react'

import { useNavigate, useParams } from 'react-router'
function UserEdit() {
    const {id}=useParams()

        const [name,setName]=useState('')
        const [age,setAge]=useState('')
        const [email,setEmail]=useState('')
         const url="http://localhost:3000/users/"+id;
         const navigate=useNavigate();

    useEffect(
        ()=>{
           getUserData()
        },[]
    )

      const getUserData=async()=>{
           
            let response=await fetch(url)
            response = await response.json()

            setName(response.name)
            setAge(response.age)
            setEmail(response.email)
        }

        const updateUser=async()=>{
            let response=await fetch(url,{
                method:'PUT',
                body:JSON.stringify({name,age,email})
            });
            response = await response.json()
            if(response){
                alert('record updated')
                navigate('/')
            }
        }

    return (
      <div style={{textAlign:'center'}}>
          <h1>User edit</h1>
          <input type="text" Value={name} onChange={(event)=>setName(event.target.value)} placeholder='enter name'/><br /><br />

          <input type="text" Value={age} onChange={(event)=>setAge(event.target.value)} placeholder='enter age'/><br /><br />
          <input type="text" Value={email} onChange={(event)=>setEmail(event.target.value)} placeholder='enter email'/><br /><br />
          <button onClick={updateUser}>Update user</button>
      </div>
    )
}

export default UserEdit
