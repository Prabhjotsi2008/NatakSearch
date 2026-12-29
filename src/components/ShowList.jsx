import InputCont from "./InputCont"
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router";
import { useLoaderData } from "react-router"
import ShowCard from "./ShowCard";

function ShowList() {
    const results = useLoaderData();

    // console.log(results);

  return (
    <div className="h-full p-4 flex flex-col gap-4 md:gap-8">
        <div className="flex">
            <Link aria-label="Back to home" to="/" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl md:rounded-2xl border-slate-400 dark:border-slate-600 border-2 shadow-sm shadow-slate-200 dark:shadow-slate-800 cursor-pointer transition-colors duration-200 active:scale-95" viewTransition><IoIosArrowBack/></Link>
        </div>

        <InputCont/>

        {results.length === 0 ?
        (
            <div className="h-full flex">
                <p className="bg-slate-200 dark:bg-slate-800 px-3 p-10 sm:px-6 md:p-10 text-xl md:text-2xl xl:text-3xl font-semibold rounded-lg md:rounded-xl border-2 border-slate-400 dark:border-slate-600 m-auto shadow-sm shadow-slate-200 dark:shadow-slate-800 ">No Matching Show Found...</p>
            </div>
        )
        
        :
            
        (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {results.map(({show}) => (
                    <ShowCard id={show.id} show={show} />
                ))}
            </div>
        )
        }
    </div>
  )
}

export default ShowList