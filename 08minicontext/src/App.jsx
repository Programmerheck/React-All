import { useState } from 'react'
import UserContextProvider from './Context/UserContextProvider'
import Login from "./Components/Login"
import Profile from "./Components/Profile"
import './App.css'

function App() {
  

  return (
    <UserContextProvider>
     <h1>react is share ,re</h1>
     <Login/>
       <Profile/>
    </UserContextProvider>
  )
}

export default App
