import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter , Route , Routes } from 'react-router'
import Error from './Components/Error.jsx'
import Layout from './Components/HomeRoutes/Layout.jsx'
import Profile from './Components/Profile/Profile.jsx'
import CallDetails from './Components/CallDetails/CallDetails.jsx'
import Groups from './Components/Groups/Groups.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          {/* Define child routes here */}
            <Route path='' element={<Layout />}>
              <Route path='calls' element={<CallDetails />} />
              <Route path='groups' element={<Groups />} />
            </Route>
          <Route path='profile' element={<Profile />}></Route>
        </Route>
        <Route path='*' element={<Error />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
