import Image from "next/image";
import Link from "next/link";
import { cx } from "@/utils/all";
import { urlForImage } from "@/lib/sanity/image";
import { parseISO, format } from "date-fns";
import { PhotoIcon } from "@heroicons/react/24/outline";
import LocationsLabel from "@/components/blog/locationsLabel";
import IYazarlar from "@/interfaces/author/yazarlar.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";
import PostListAuthor from "./postlistauthor";
import { getAuthors } from "@/services/author/author.service";
import { filterString } from "@/utils/filterParse";
import { tr } from 'date-fns/locale';
import { getCountries } from "@/services/localtions/countries.service";
import { IBaseLocationIds, IBaseLocations } from "@/interfaces/locations/baseLocations.interface";
import { getCities } from "@/services/localtions/cities.service";
import { getDistricts } from "@/services/localtions/districts.service";
import { getNeighborhoods } from "@/services/localtions/neighborhoods.service";
import { getStreetsAvenues } from "@/services/localtions/streetsavenues.service";

export default function PostList({
  post,
  aspect,
  minimal,
  pathPrefix,
  preloadImage,
  fontSize,
  fontWeight
}: {
  post: IYazilar,
  aspect?: any,
  minimal?: any,
  pathPrefix?: any,
  preloadImage?: any,
  fontSize?: any,
  fontWeight?: any
}) {

  if (!post) return <>Veri Hatası</>;

  const images = JSON.parse(post.ana_dosya)[0];
  const locationIds: IBaseLocationIds = JSON.parse(post.konumlar);

  if (!locationIds) return <>Veri Hatası</>;

  // Verileri Promise.all ile alalım
  const authorPromise = getAuthors({ page: 1, size: 25, filters: filterString({ id: post.yazar_id }) });
  const countriesPromise = getCountries({ page: 1, size: 25, filters: filterString({ id: locationIds.ulke }) });
  const citiesPromise = getCities({ page: 1, size: 25, filters: filterString({ sehir_key: locationIds.sehir }) });
  const districtsPromise = getDistricts({ page: 1, size: 25, filters: filterString({ ilce_key: locationIds.ilce }) });
  const neighborhoodsPromise = getNeighborhoods({ page: 1, size: 25, filters: filterString({ mahalle_key: locationIds.mahalle }) });
  const streetsAvenuesPromise = getStreetsAvenues({ page: 1, size: 25, filters: filterString({ id: locationIds.sokakcadde }) });

  // Verileri Promise.all ile aldığımızda, ardından render işlemi yapalım
  return (
    Promise.all([
      authorPromise,
      countriesPromise,
      citiesPromise,
      districtsPromise,
      neighborhoodsPromise,
      streetsAvenuesPromise
    ])
      .then(
        ([
          authorResponse,
          countriesResponse,
          citiesResponse,
          districtsResponse,
          neighborhoodsResponse,
          streetsAvenuesResponse
        ]) => {
          const author: IYazarlar = authorResponse.items[0];
          const locations: IBaseLocations = {
            ulke: countriesResponse.items[0],
            sehir: citiesResponse.items[0],
            ilce: districtsResponse.items[0],
            mahalle: neighborhoodsResponse.items[0],
            sokakcadde: streetsAvenuesResponse.items[0]
          };

          // Veriler başarılı şekilde geldiyse
          return (
            <div
              className={cx("group cursor-pointer px-3 flex flex-col space-y-3", minimal && " grid gap-5 md:grid-cols-[2fr_1fr]")}
            >
              <div
                className={cx("overflow-hidden rounded-sm bg-gray-100 dark:bg-gray-800")}
              >
                <Link
                  className={cx(
                    "relative block",
                    aspect === "landscape" ? "aspect-video" : aspect === "custom" ? "aspect-video" : "aspect-video"
                  )}
                  href={`/post/${post.slug}`}
                >
                  {images ? (
                    <Image
                      src={`${process.env.NEXT_API_FILES_URL}/${images}`}
                      alt={`${post.slug}-img` || "Thumbnail"}
                      fill
                      sizes="(max-width: 768px) 30vw, 33vw"
                    />
                  ) : (
                    <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-gray-200">
                      <PhotoIcon />
                    </span>
                  )}
                </Link>
              </div>

              <div className={cx("flex flex-col")}>
                {/* <LocationsLabel locations={locations} nomargin={minimal} /> */}
                <h2 className={cx("text-xl", aspect === "landscape" ? "lg:text-5xl" : aspect === "custom" ? "lg:text-3xl" : "lg:text-2xl" ,"font-semibold")}>
                  <Link href={`/post/${post.slug}`}>
                    <span>{post.baslik}</span>
                  </Link>
                </h2>

                <div>
                  {post.ozet && (
                    <p className="mt-2 line-clamp-3 text-base text-gray-500 dark:text-gray-400">
                      <Link href={`/post/${post.slug}`}>{post.ozet}</Link>
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-center space-x-3 text-xs text-gray-400 dark:text-gray-400">
                  {/* <PostListAuthor author={author} /> */}
                  <span className="">Yayınlanma Tarihi:</span>
                  <time dateTime={post?.published ?? post.created_at}>
                    {format(parseISO(post?.published ?? post.created_at), "MMMM dd, yyyy", { locale: tr })}
                  </time>
                </div>
                
              </div>
            </div>
          );
        }
      )
      .catch((error) => {
        console.error("Veri alma hatası:", error);
        return <div>Veri Hatası</div>;
      })

  );
}
