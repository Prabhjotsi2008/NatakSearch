import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate, useLoaderData } from "react-router";
import { LiaHomeSolid } from "react-icons/lia";
import { stripHtml } from "../utils/stripHtml";

function ShowDetails() {
    const show = useLoaderData();
    const navigate = useNavigate();

    const imageURL = show.image?.original || "https://via.placeholder.com/210x295?text=No+Poster";

    const platform = show.network?.name || show.webChannel?.name;

    const statusEvaluator = {
        "Running" : "bg-emerald-600/15 hover:bg-emerald-600/30 text-emerald-700 dark:text-emerald-300",
        "Ended" : "bg-rose-600/15 hover:bg-rose-600/30 text-rose-700 dark:text-rose-300",
        "To Be Determined" : "bg-amber-600/15 hover:bg-amber-600/30 text-amber-700 dark:text-amber-300",
        "In Development": "bg-sky-600/15 hover:bg-sky-600/30 text-sky-700 dark:text-sky-300"
    }

  return (
    <div className="h-full p-4 flex flex-col gap-4 md:gap-8">

        <div className="flex justify-between">
            <button aria-label="Back to Show List Section" onClick={() => (window.history.state?.idx > 0 ? navigate(-1, { viewTransition: true }) : navigate("/", { viewTransition: true }))} className="bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl md:rounded-2xl border-slate-400 dark:border-slate-600 border-2 shadow-sm shadow-slate-200 dark:shadow-slate-800 cursor-pointer transition-colors duration-200 active:scale-95"><IoIosArrowBack/></button>

            <Link aria-label="Go to Home" to="/" className="bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl md:rounded-2xl border-slate-400 dark:border-slate-600 border-2 shadow-sm shadow-slate-200 dark:shadow-slate-800 cursor-pointer text-xl transition-colors duration-200 active:scale-95" viewTransition><LiaHomeSolid/></Link>
        </div>

        <div className="h-full flex items-center justify-center py-2 sm:px-4 md:px-10 lg:px-20">
            <div className="bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl md:rounded-2xl border-slate-400 dark:border-slate-600 border-2 shadow-sm shadow-slate-200 dark:shadow-slate-800 flex flex-col sm:flex-row gap-2 w-full transition-all duration-200">

                <a target={show.officialSite ? "_blank" : undefined} rel={show.officialSite ? "noopener noreferrer" : undefined} href={show.officialSite || undefined} className="flex items-center justify-center">
                    <img src={imageURL} alt={show.name} className="w-36 h-48 lg:w-48 lg:h-64 xl:w-54 xl:h-72 object-cover rounded-lg md:rounded-xl shadow-sm shadow-slate-200 dark:shadow-slate-800 shrink-0 select-none"/>
                </a>

                <div className="flex flex-col gap-4 md:gap-4 xl:gap-6 w-full md:px-2 lg:px-4">
                    <p className="py-2 border-b-2 border-slate-400 dark:border-slate-600 font-semibold text-lg md:text-xl xl:text-2xl text-indigo-700 dark:text-indigo-400">{show.name}</p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:text-base">
                        <p>
                            <span className="font-semibold">Rating:</span>{" "}
                            {show.rating?.average ? `${show.rating.average} ⭐` : "N/A"}
                        </p>
                        {show.language && (
                            <p>
                                <span className="font-semibold">Language:</span>{" "}
                                {show.language}
                            </p>
                        )}
                        {show.status && (
                            <p>
                                <span className="font-semibold">Status: </span><span className={`text-xs md:text-sm font-medium px-2.5 py-1 rounded-full ${statusEvaluator[show.status]}`}>{show.status}</span>
                            </p>
                        )}
                        {show.premiered && (
                            <p>
                                <span className="font-semibold">Premiered:</span>{" "}
                                {show.premiered}
                            </p>
                        )}
                        {platform && (
                            <p>
                                <span className="font-semibold">Platform:</span> {platform}
                            </p>
                        )}
                    </div>

                    {show.genres?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {show.genres.map((genre) => (
                                <span
                                    key={genre}
                                    className="text-xs md:text-sm font-medium px-2.5 py-1 rounded-full bg-indigo-600/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600/30"
                                >
                                    {genre}
                                </span>
                            ))}
                        </div>
                    )}

                    <p className="text-sm md:text-base leading-relaxed">
                          {stripHtml(show.summary)}
                     </p>
                </div>
              </div>
            </div>
        </div>
    )
}

export default ShowDetails