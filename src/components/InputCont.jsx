import { useState, useEffect, useRef } from "react";
import { BiSearchAlt2 } from "react-icons/bi";
import { SHOW_PLACEHOLDERS } from "../utils/showPlaceholders";
import Typed from "typed.js";
import { useNavigate } from "react-router";

function InputCont() {
  const [show,setShow] = useState("");
  const navigate = useNavigate(); // lets you navigate between pages

  // const [index,setIndex] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setIndex((prev) => (prev + 1) % SHOW_PLACEHOLDERS.length);
  //   },2000);

  //   return () => clearInterval(interval);
  // }, [])

  const inputRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(inputRef.current, {
      strings: SHOW_PLACEHOLDERS,
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1500,
      attr: "placeholder",
      bindInputFocusEvents: false,
      loop: true,
      smartBackspace: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const showName = show.trim();
    if(!showName) return;
    // console.log(showName);
    navigate(`/show-list?q=${encodeURIComponent(showName)}`, { viewTransition: true }); // helps to navigate to show-list
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg md:rounded-xl border-2 border-slate-400 dark:border-slate-600 shadow-sm shadow-slate-200 dark:shadow-slate-800 w-full flex bg-slate-200 dark:bg-slate-800 p-2 md:pr-4 focus-within:border-indigo-600 transition-all duration-200">
        <input type="text" ref={inputRef} className="w-full py-2 px-2 md:px-4  md:text-lg outline-0 font-semibold" value={show} onChange={(e) => setShow(e.target.value)}/>
        <button type="submit" aria-label="Search shows" className="flex justify-center items-center text-xl md:text-2xl bg-indigo-600 px-3 py-1 rounded-full shadow-sm shadow-slate-200 dark:shadow-slate-800 text-slate-100 hover:bg-indigo-700 active:bg-indigo-600 cursor-pointer transition-colors duration-200 active:scale-95">
          <BiSearchAlt2/>
        </button>
    </form>
  )
}

export default InputCont;