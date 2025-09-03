import React, { useEffect, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout'
import Home from './Component/Home'
import Movie from './Component/Movie'
import Tv from './Component/Tv'
import Register from './Component/Register'
import Login from './Component/Login'
import NotFound from './Component/NotFound'
import {Toaster} from "react-hot-toast"
import DetailesMovie from './Component/Detailes/DetailesMovie'
import DetailesTv from './Component/Detailes/DetailesTv'
import {jwtDecode} from "jwt-decode"

export default function App() {

  let [logindata,setLoginData]=useState(null)

  function SaveLoginData() {
    let encodedToken=localStorage.getItem("USERToken");
    let decodedToken=jwtDecode(encodedToken)
    console.log(decodedToken);
    setLoginData(decodedToken)
    

  }

  useEffect(()=>{
    if (localStorage.getItem("USERToken")) {
      SaveLoginData()
    }
  },[])




  let x= createBrowserRouter([
    {path:"",element:<Layout logindata={logindata} setLoginData={setLoginData}/>,children:[
      {path:"home",element:<Home/>},
      {path:"movie",element:<Movie/>},
      {path:"tv",element:<Tv/>},
      {path:"detailesmovie/:id",element:<DetailesMovie/>},
      {path:"detailestv/:id",element:<DetailesTv/>},
      {index:true,element:<Login SaveLoginData={SaveLoginData}/>},
      {path:"register",element:<Register/>},
    {path:"*",element:<NotFound/>},

    ]}
  ])


  return<>
  <Toaster/>
  <RouterProvider router={x}></RouterProvider>
  
  </>
}
