import React from "react";
import { LuSunMedium } from "react-icons/lu";

function Header(){
    return (
      <div className="text-xl md:text-2xl py-2 pb-3 text-slate-100 font-semibold flex justify-between border-b-2 border-slate-800">
        <div className="w-full flex justify-center items-center">
          <p className="bg-slate-800 py-2 px-3 md:px-4 rounded-lg md:rounded-xl border-2 border-slate-600 m-auto shadow-sm shadow-slate-800">
            Natak-Search
          </p>
        </div>
        <button className="bg-slate-800 md:py-1 px-3 rounded-2xl md:rounded-2xl border-slate-600 border-2 shadow-sm shadow-slate-800">
          <LuSunMedium />
        </button>
      </div>
    );
}


export default Header;