import { useState, useEffect } from 'react'
import './App.css'
import { Header, Footer, Home } from './components';
import { ThemeProvider } from './contexts/themeContext'

function App() {
  const [theme,setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    const html = document.querySelector("html");
    html.classList.remove("light","dark");
    html.classList.add(theme);

    localStorage.setItem("theme",theme);
    
    console.log("Current Theme:",theme);
  },[theme]);

  return (
    <ThemeProvider value={{theme,setTheme}}>
      <div className='w-full h-screen bg-slate-100 dark:bg-slate-950 text-center px-4 md:px-20 lg:px-36 xl:px-64'>
        <div className='md:border-x-2 md:border-slate-300 md:dark:border-slate-800 w-full h-screen md:px-4 flex flex-col text-slate-700 dark:text-slate-100'>
        <Header/>
        <div className='h-full'><Home/></div>
        <Footer/>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
