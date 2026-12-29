import { Link } from "react-router";

function ShowCard({id,show}) {
    const imageURL = show.image?.medium || "https://via.placeholder.com/210x295?text=No+Poster";

  return (
    <Link to={`/show/${id}`} className="bg-slate-200 dark:bg-slate-800  font-semibold rounded-lg md:rounded-xl border-2 border-slate-400 dark:border-slate-600 m-auto shadow-sm shadow-slate-200 dark:shadow-slate-800 flex flex-col hover:border-indigo-700 transition-all duration-200 hover:-translate-y-1 hover:shadow-md active:scale-95 active:rotate-2" viewTransition>
        <img src={imageURL} alt={show.name} className="w-full h-72 object-cover rounded-t-lg md:rounded-t-xl select-none"/>

        <p className="bg-transparent flex justify-center items-center p-2">{show.name}</p>
    </Link>
  )
}

export default ShowCard