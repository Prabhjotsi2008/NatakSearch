import { useState } from 'react'
import './App.css'
import Header from './components/Header'

function App() {
  return (
    <div className='w-full h-screen bg-slate-950 text-center px-4 md:px-20 lg:px-64'>
      <div className='md:border-2 md:border-slate-800 md:w-full md:h-screen md:px-4'>
      <Header/>
      </div>
    </div>
  )
}

export default App
