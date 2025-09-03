import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

export default function Layout({logindata,setLoginData}) {
  return <>
  <Navbar logindata={logindata} setLoginData={setLoginData}/>
  <Outlet/>
  <Footer/>
  </>
}
