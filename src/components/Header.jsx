import React from "react";
import { LuSunMedium } from "react-icons/lu";
import { FiMoon } from "react-icons/fi";
import { useTheme } from "../contexts/themeContext";

function Header(){
    const {theme,setTheme} = useTheme();

    function toggler(){
        theme==="light" ? setTheme("dark") : setTheme("light");
    }

    return (
      <div className="text-xl md:text-2xl py-2 pb-3 text-slate-700 dark:text-slate-100 font-semibold flex justify-between border-b-2 border-slate-300 dark:border-slate-800">
        <div className="w-full flex justify-center items-center">
          <p className="bg-slate-200 dark:bg-slate-800 py-2 px-3 md:px-4 rounded-lg md:rounded-xl border-2 border-slate-400 dark:border-slate-600 m-auto shadow-sm shadow-slate-200 dark:shadow-slate-800 transition-colors duration-200">
            Natak-Search
          </p>
        </div>
        <button aria-label="Toggle Theme" className="bg-slate-200 dark:bg-slate-800 md:py-1 px-3 rounded-2xl md:rounded-2xl border-slate-400 dark:border-slate-600 border-2 shadow-sm shadow-slate-200 dark:shadow-slate-800 cursor-pointer transition-colors duration-200 active:scale-95" onClick={toggler}>
          {theme === "light" ? <LuSunMedium/> : <FiMoon/>}
        </button>
      </div>
    );
}


export default Header;