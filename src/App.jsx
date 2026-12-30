import { useState, useEffect } from 'react'
import './App.css'
import { Header, Footer, Home } from './components';
import { ThemeProvider } from './contexts/themeContext';
import { Outlet, useNavigation } from 'react-router';

function App() {
  const [theme,setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  useEffect(() => {
    const html = document.querySelector("html");
    html.classList.remove("light","dark");
    html.classList.add(theme);

    localStorage.setItem("theme",theme);
    
    // console.log("Current Theme:",theme);
  },[theme]);

  return (
    <ThemeProvider value={{theme,setTheme}}>
      <div className='w-full h-full min-h-screen bg-slate-100 dark:bg-slate-950 text-center px-4 md:px-20 lg:px-36 xl:px-64 selection:bg-slate-300 dark:selection:bg-slate-700'>
        <div className='md:border-x-2 md:border-slate-300 md:dark:border-slate-800 w-full min-h-screen md:px-4 flex flex-col text-slate-700 dark:text-slate-100'>
        <Header/>
          <main className={`flex-1 transition-opacity duration-200 ${isLoading ? "opacity-50" :"opacity-100"}`}>
            <Outlet />
          </main>
        <Footer/>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
