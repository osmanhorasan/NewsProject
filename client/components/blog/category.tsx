import Link from "next/link";
import { FaFire, FaYoutube } from "react-icons/fa";

export const CategoryLabel = ({
  isKategori,
  location
}: {
  isKategori: boolean;
  location: string;
}) => {
  return (
    <div className="flex gap-3">
      <Link className="text-xs text-gray-400" href={`/${location}`}>
        {location &&
          location.trim() &&
          location.toLocaleUpperCase("tr-TR")}
      </Link>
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
