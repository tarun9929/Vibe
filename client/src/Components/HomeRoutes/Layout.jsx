import React from 'react'
import { Outlet } from 'react-router-dom'
import SideMenu from '../SideMenu/SideMenu'

function Home() {
  return (
    <>
        <SideMenu />
        <Outlet />
    </>
  )
}

export default Home
