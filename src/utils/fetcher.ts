export const fetcher = (url: string) =>
  fetch(url, {
    headers: {
      Authorization: import.meta.env.VITE_PEXELS_API_KEY
    }
  }).then(res => {
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  });
