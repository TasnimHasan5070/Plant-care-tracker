import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import route from './component/Route.jsx'
import Authprovider from './component/Authprovider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>
    <RouterProvider router={route}>
       <App />
    </RouterProvider>
    </Authprovider>
  </StrictMode>,
)
