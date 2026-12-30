import { useTheme } from "../contexts/themeContext"
import { FaHeart } from "react-icons/fa";

function Footer() {
    const {theme} = useTheme();
  return (
    <div className="mt-auto w-full py-2 border-t-2 border-slate-300 dark:border-slate-800 text-lg md:text-xl text-slate-700 dark:text-slate-100">
        <p>Made with <FaHeart className="inline align-middle -mt-0.5 text-indigo-700 dark:text-indigo-400 transition-colors duration-200" /> by <a href="https://github.com/Prabhjotsi2008" target="_blank" rel="noopener noreferrer" className="font-bold no-underline text-indigo-700 dark:text-indigo-400 transition-colors duration-200">Prabhjot Singh</a></p>
    </div>
  )
}

export default Footer