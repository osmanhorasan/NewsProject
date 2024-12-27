import Footer from "@/components/footer";
import { urlForImage } from "@/lib/sanity/image";
import Navbar from "@/components/navbar";

async function sharedMetaData(params) {
  const settings: any = {}; //await getSettings();

  return {
    title: {
      default:
        settings?.title ||
        "Türkiye'nin Kaza Haberleri - Anlık ve Doğru Bilgiler",
      template: "%s | Kaza Haberleri ve Gelişmeler"
    },
    description:
      settings?.description ||
      "Türkiye genelinde yaşanan trafik kazaları, iş kazaları ve diğer kaza haberlerini anlık olarak takip edin. En doğru bilgiler burada.",
    keywords: [
      "kaza haberleri",
      "trafik kazası",
      "Türkiye kazaları",
      "güncel kaza haberleri",
      "son dakika kaza haberleri",
      "iş kazası",
      "trafik güvenliği",
      "otobüs kazası",
      "motosiklet kazası",
      "hava yolu kazaları",
      "deniz kazaları"
    ],
    authors: [
      {
        name: "Kaza Haber Ekibi",
        url: settings?.authorUrl || "https://trafikkazasi.net"
      }
    ],
    canonical: settings?.url || "https://trafikkazasi.net",
    openGraph: {
      title:
        settings?.title ||
        "Türkiye'nin Kaza Haberleri - Son Dakika ve Güncel Gelişmeler",
      description:
        settings?.description ||
        "Trafik, iş ve diğer kazalara dair tüm gelişmeleri Türkiye'nin en hızlı haber kaynağından öğrenin.",
      url: settings?.url || "https://trafikkazasi.net",
      type: "website",
      siteName: "Kaza Haber",
      locale: "tr_TR",
      images: [
        {
          url:
            urlForImage(settings?.openGraphImage)?.src ||
            "/img/opengraph.jpg",
          width: 1200,
          height: 630,
          alt: "Kaza Haberleri - Trafik ve Güncel Kazalar"
        }
      ]
    },
    twitter: {
      title:
        settings?.title ||
        "Türkiye'nin Kaza Haber Sitesi - Son Dakika Gelişmeleri",
      description:
        settings?.description ||
        "Anlık kaza haberleri ve gelişmeler için Türkiye'nin en güvenilir kaynağını ziyaret edin.",
      card: "summary_large_image",
      images: [
        urlForImage(settings?.openGraphImage)?.src ||
          "/img/twitter-card.jpg"
      ]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export async function generateMetadata({ params }) {
  return await sharedMetaData(params);
}

export default async function Layout({ children, params }) {
  const settings = {}; //await getSettings();
  return (
    <>
      <Navbar />
      <div>{children}</div>

      <Footer {...settings} />
    </>
  );
}
// enable revalidate for all pages in this layout
// export const revalidate = 60;
