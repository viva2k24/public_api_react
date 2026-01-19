import useSWR from "swr";
import { fetcher } from "../utils/fetcher";
import type { PexelsResponse } from "../types/pexels";

const API_URL = "https://api.pexels.com/v1/search?query=flowers";

function PexelsGallery() {
  const { data, error, isLoading } = useSWR<PexelsResponse>(
    API_URL,
    fetcher
  );

  if (isLoading) return <p>Loading images...</p>;
  if (error) return <p>Failed to load images</p>;

  return (
    <div className="p-5">
      <h2 className="text-center font-bold text-3xl">Flower Gallery</h2>

      <div className="pl-4 pt-7 grid gap-10 [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]">
        {data?.photos?.map(photo => (
          <div
            key={photo?.id}
            className="rounded-xl overflow-hidden shadow-md transition duration-300 hover:shadow-xl  hover:shadow-black/40
  "
          >
            <img
              src={photo?.src?.medium??"No pictures available"}
              alt={photo?.alt??"Flower Image"}
              className="w-full h-[200px] object-cover"
            />

            <div className="p-2.5">
              <p className="text-sm">{photo?.alt??"No description available"}</p>
              <small>📸 {photo?.photographer??"Unknown photographer"}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PexelsGallery;
