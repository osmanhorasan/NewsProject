import { PostDetails } from "@/components/post/postDetails";
import PostContainer from "@/components/post_gallery/PostContainer";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";
import { getCities } from "@/services/localtions/cities.service";
import { getDistricts } from "@/services/localtions/districts.service";
import { getNeighborhoods } from "@/services/localtions/neighborhoods.service";
import { getStreetsAvenues } from "@/services/localtions/streetsavenues.service";
import { getPosts } from "@/services/posts/posts.service";
import { filterString } from "@/utils/filterParse";
import endsWithNumbers, { determineLevelFromURL } from "@/utils/slug";

export const generateMetadata = ({ params }) => {
  const isSlug = endsWithNumbers(params.news[params.news.length - 1]);

  const sentence = isSlug
    ? params.news[params.news.length - 1]
        .split("-") // Kelimeleri ayırır.
        .map(
          (word: string, index: number) =>
            index === 0
              ? word.charAt(0).toLocaleUpperCase("tr-TR") +
                word.slice(1)
              : word // İlk kelimenin baş harfini büyüt.
        )
        .join(" ") // Kelimeleri boşlukla birleştirir.
        .replace(/\s\d+$/, "")
    : params.news
        .join(" ")
        .split(" ")
        .map(
          word =>
            word.charAt(0).toLocaleUpperCase("tr-TR") + word.slice(1)
        )
        .join(" ");

  return {
    title: `${sentence}`
    // ${isSlug ? "Kaza Haberi" : "Kaza Haberleri"}
  };
};

const CityPage = async ({
  params,
  searchParams // Search params buradan alınır
}: {
  params: { news: string[] };
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  const { news } = params;
  const isSlug = endsWithNumbers(news[news.length - 1]);
  const slug = news[news.length - 1];

  const level:
    | "city"
    | "district"
    | "neighborhood"
    | "street"
    | "slug" = isSlug
    ? "slug"
    : determineLevelFromURL(news.length - 1); // Güncel hesaplama

  let newsData: IBaseResponseReadlist<IYazilar> | null = null;

  if (isSlug) {
    try {
      const post = await getPosts({
        page: 1,
        size: 25,
        filters: filterString({
          slug: slug
        })
      });
      if (!post.items.length) throw new Error("Post not found.");
      return <PostDetails loading={true} post={post.items[0]} />;
    } catch (error) {
      return (
        <p className="flex w-full items-center justify-center py-24 text-5xl">
          Gönderi bulunamadı
        </p>
      );
    }
  }

  try {
    let filters: {
      [key: string]: string | number; // string veya number tipi olabilir
    } = {};

    // Şehir işlemleri
    if (level === "city") {
      const cities = await getCities({
        page: 1,
        size: 1,
        filters: filterString({ sehir_slug: news[0] })
      });

      if (!cities.items.length) throw new Error("City not found.");

      filters.sehir_key = cities.items[0].sehir_key; // number olabilir
    } else if (level === "district") {
      const cities = await getCities({
        page: 1,
        size: 1,
        filters: filterString({ sehir_slug: news[0] })
      });

      if (!cities.items.length) throw new Error("City not found.");

      const districts = await getDistricts({
        page: 1,
        size: 1,
        filters: filterString({
          ilce_slug: news[1],
          ilce_sehirkey: cities.items[0].sehir_key
        })
      });

      if (!districts.items.length)
        throw new Error("District not found.");

      filters.sehir_key = cities.items[0].sehir_key; // number olabilir
      filters.ilce_key = districts.items[0].ilce_key; // number olabilir
    } else if (level === "neighborhood") {
      const cities = await getCities({
        page: 1,
        size: 1,
        filters: filterString({ sehir_slug: news[0] })
      });

      if (!cities.items.length) throw new Error("City not found.");

      const districts = await getDistricts({
        page: 1,
        size: 1,
        filters: filterString({
          ilce_slug: news[1],
          ilce_sehirkey: cities.items[0].sehir_key
        })
      });

      if (!districts.items.length)
        throw new Error("District not found.");

      const neighborhoods = await getNeighborhoods({
        page: 1,
        size: 1,
        filters: filterString({
          mahalle_slug: news[2],
          mahalle_ilcekey: districts.items[0].ilce_key
        })
      });

      if (!neighborhoods.items.length) {
        throw new Error(
          `Mahalle '${news[2]}' bulunamadı.Lütfen URL'yi kontrol edin.`
        );
      }

      filters.sehir_key = cities.items[0].sehir_key; // number olabilir
      filters.ilce_key = districts.items[0].ilce_key; // number olabilir
      filters.mahalle_key = neighborhoods.items[0].mahalle_key; // string veya number olabilir
    } else if (level === "street") {
      const cities = await getCities({
        page: 1,
        size: 1,
        filters: filterString({ sehir_slug: news[0] })
      });

      if (!cities.items.length) throw new Error("City not found.");

      const districts = await getDistricts({
        page: 1,
        size: 1,
        filters: filterString({
          ilce_slug: news[1],
          ilce_sehirkey: cities.items[0].sehir_key
        })
      });

      if (!districts.items.length)
        throw new Error("District not found.");

      const neighborhoods = await getNeighborhoods({
        page: 1,
        size: 1,
        filters: filterString({
          mahalle_slug: news[2],
          mahalle_ilcekey: districts.items[0].ilce_key
        })
      });

      if (!neighborhoods.items.length) {
        throw new Error("Neighborhood not found.");
      }

      const streetsAvenues = await getStreetsAvenues({
        page: 1,
        size: 1,
        filters: filterString({
          sokak_cadde_slug: news[3],
          sokak_cadde_mahallekey: neighborhoods.items[0].mahalle_key
        })
      });

      if (!streetsAvenues.items.length) {
        throw new Error("Street/Avenue not found.");
      }

      filters.sehir_key = cities.items[0].sehir_key; // number olabilir
      filters.ilce_key = districts.items[0].ilce_key; // number olabilir
      filters.mahalle_key = neighborhoods.items[0].mahalle_key || 0; // string veya number olabilir
      filters.sokak_cadde_id = streetsAvenues.items[0].id || 0; // number olabilir
    } else {
      throw new Error("Invalid level detected.");
    }

    // Undefined değerleri filtrelerden çıkartmak için
    filters = Object.fromEntries(
      Object.entries(filters).filter(
        ([_, value]) => value !== undefined
      )
    );

    // Posts verisini filtrelerle almak
    newsData = await getPosts({
      page: 1,
      size: 25,
      filters: filterString(filters)
    });
  } catch (error) {
    console.error("Error:", error);
    return (
      <p className="flex w-full items-center justify-center py-24 text-5xl">
        {error.message || "Aradığınız sayfa bulunamadı."}
      </p>
    );
  }

  return <PostContainer posts={newsData} params={news} />;
};

export default CityPage;
