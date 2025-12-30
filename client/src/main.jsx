import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter , Route , Routes } from 'react-router'
import Error from './Components/Error.jsx'
import Layout from './Components/HomeRoutes/Layout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          {/* Define child routes here */}
          <Route index element={<Layout />}>
            
          </Route>
        </Route>
        <Route path='*' element={<Error />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
