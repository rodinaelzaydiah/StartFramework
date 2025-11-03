import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Home/Home'
import Layout from './Layout/Layout'
import About from './About/About'
import Contact from './Contact/Contact'
import Portfolio from './Portfolio/Portfolio'
import NotFound from './NotFound/NotFound'

let router = createBrowserRouter ([
  {path: "",element:<Layout/> ,
    children:[
    { path:"", element: <Home/>},
    { path:"About", element: <About/>},
    { path:"Contact", element: <Contact/>},
    { path:"Portfolio", element: <Portfolio/>},
    { path:"*", element: <NotFound/>},
] 
}

])

export default function App() {



  return (

    <RouterProvider router={router} />
      
  )
}

