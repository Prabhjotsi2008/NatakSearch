import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import {ShowList,Home, ShowDetails} from './components'
import { showLoader } from './utils/showLoader.js'
import { showDetailsLoader } from './utils/showDetailsLoader.js'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='' element={<Home/>} />
      <Route path='show-list' element={<ShowList/>} loader={showLoader}/>
      <Route path='show/:id' element={<ShowDetails/>} loader={showDetailsLoader}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
