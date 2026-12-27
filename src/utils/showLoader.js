// React Router automatically passes a request object into Loader Function

export async function showLoader({request}){ 
    const url = new URL(request.url);
    const showName = url.searchParams.get("q")?.trim();

    if(!showName) return [];

    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(showName)}`);

    if (!response.ok) {
      throw new Response("Failed to fetch shows", { status: res.status });
    }

  return response.json();
}