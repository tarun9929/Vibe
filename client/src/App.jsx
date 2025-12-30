import React from 'react'
import { Outlet } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

function App() {
  const [auth , setAuth] = React.useState(true);

  if(!auth) {
    return <Navigate to="/login" />
  } 

  return (
    <>
      <Outlet />
    </>
  )
}

export default App
