import Link from "next/link";
import { FaFire, FaYoutube } from "react-icons/fa";

export const CategoryLabel = ({
  isKategori,
  count,
  locations
}: {
  isKategori: boolean;
  count?: number;
  locations: string[];
}) => {
  // Eğer count varsa, count kadar eleman göster, yoksa tüm locations dizisini göster
  const displayLocations = count
    ? locations.slice(0, count)
    : locations;

  return (
    <div className="flex gap-3">
      <div className="flex items-center gap-1">
        {displayLocations.map((location, index) => (
          <>
            <Link
              className="text-xs text-gray-400"
              href={`/${index < 1 ? location : displayLocations.join("/")}`}>
              {location &&
                location.trim() &&
                location.toLocaleUpperCase("tr-TR")}
            </Link>
            {index < displayLocations.length - 1 && (
              <span className="text-xs text-gray-400">/</span>
            )}
          </>
        ))}
      </div>
      {isKategori ? (
        <span className="flex items-center gap-1 text-xs text-[#FF0033]">
          <FaYoutube color="#FF0033" />
          Video Haber
        </span>
      ) : (
        <></> // Popüler içerik için kapalı yorum satırını olduğu gibi bırakabilirsiniz.
      )}
    </div>
  );
};
