import {NavLink, Route,Routes} from 'react-router-dom'

import './App.css'
import UserList from './assets/UserList'
import UserAdd from './assets/UserAdd'
import UserEdit from '/src/assets/UserEdit'

function App() {


 

  return (  
    <>
      <ul className='nav-list'>
        <li>
          <NavLink to='/'>list</NavLink>
          
        </li>
        <li>
          <NavLink to='/add'>Add user</NavLink> 
        </li>
      </ul>
     <Routes>
      <Route path='/' element={<UserList />} />
      <Route path='/add' element={<UserAdd />} />
      <Route path='/edit/:id' element={<UserEdit />} />
     </Routes>
     
    </>
  )
}

export default App
