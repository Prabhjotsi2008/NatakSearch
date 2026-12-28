// React Router automatically passes a params object into Loader Function
// It has information about /:id param present in URL

export async function showDetailsLoader({params}){ 
    const showId = params.id;

    const response = await fetch(`https://api.tvmaze.com/shows/${showId}?embed[]=cast&embed[]=episodes`);


    if (!response.ok) {
      throw new Response("Failed to fetch shows", { status: res.status });
    }

  return response.json();
}