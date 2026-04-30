import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './components/Home/Home'
import './index.css'
import App from './App.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import Layout from './components/Layout.jsx'
// import Github  from './components/Github/Github.jsx'
import Github,{githubInfoLoader} from './components/Github/Github.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './components/About.jsx'

const router = createBrowserRouter([{
  path:'/', 
  element: <Layout/>,
  children:[
    {
       path:'', 
       element: <Home/>,
    },{
      path:"about",
      element:<About/>
    },
    {
      path:"Contact",
      element:<Contact/>
    },
    {
      path:"user/:id",
      element:<User/>
    },
    
    {
    
      path:"github",
      element:<Github/>,
      loader: githubInfoLoader
    }
  ]
}])

// const router = createBrowserRouter(
// createRoutesFromElements(
// <Route path='contact' element={<contact/>}/>)
//)

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
