import Footer from "@/components/footer";
import { urlForImage } from "@/lib/sanity/image";
import Navbar from "@/components/navbar";

async function sharedMetaData(params) {
  const settings: any = {}; //await getSettings();

  return {
    title: {
      default:
        settings?.title ||
        "Türkiye'nin Güncel Trafik Kazası Haberleri | Hızlı ve Doğru Bilgilendirme",
      template:
        "%s | muhidinde meydana gelen güncel trafik kazalarını bu kategoride bulabilirsiniz. Kazaların detayları, görüntüleri ve gelişmeleri anbean paylaşılmaktadır."
    },
    description:
      settings?.description ||
      "Türkiye'deki trafik kazalarına dair en güncel ve doğru haberler. İl bazında trafik kazaları, analizler ve önemli duyurular için hemen ziyaret edin.",
    keywords: [
      "trafik kazası haberleri",
      "Türkiye trafik kazaları",
      "güncel trafik kazası haberleri",
      " il il trafik kazası haberleri",
      "son dakika trafik kazası",
      "yol durumu ve kazalar",
      "trafik kazası analizi",
      "Türkiye kaza istatistikleri",
      "kazaya dair bilgilendirme",
      "araç kazası haberleri"
    ],
    // authors: [
    //   {
    //     name: "Kaza Haber Ekibi",
    //     url: settings?.authorUrl || "https://trafikkazasi.net"
    //   }
    // ],
    canonical: settings?.url || "https://trafikkazasi.net",
    openGraph: {
      title:
        settings?.title ||
        "Türkiye'nin Güncel Trafik Kazası Haberleri | Hızlı ve Doğru Bilgilendirme",
      description:
        settings?.description ||
        "Türkiye'deki trafik kazalarına dair en güncel ve doğru haberler. İl bazında trafik kazaları, analizler ve önemli duyurular için hemen ziyaret edin.",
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
        "Türkiye'nin Güncel Trafik Kazası Haberleri | Hızlı ve Doğru Bilgilendirme",
      description:
        settings?.description ||
        "Türkiye'deki trafik kazalarına dair en güncel ve doğru haberler. İl bazında trafik kazaları, analizler ve önemli duyurular için hemen ziyaret edin.",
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
