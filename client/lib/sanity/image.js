import createImageUrlBuilder from "@sanity/image-url";
import { dataset, projectId } from "@/lib/sanity/config";

const imageBuilder = createImageUrlBuilder({ projectId, dataset });

export const urlForImage = (imageSource) => {
  if (!imageSource) return;

  // Resim dosya adını ayırarak ID'yi ve boyutları çıkaralım
  const fileName = imageSource.split("-");  // image-<id>-<width>x<height>-<format>
  const imageId = fileName[1];  // Resmin ID'sini (örneğin: 7c2b84b0-e91c-4510-b97b-0411b93a1cc4)
  const dimensions = fileName[2];  // Boyut kısmı (örneğin: 2000x3000)
  const [width, height] = dimensions.split("x").map((num) => parseInt(num, 10));

  // Sanity resim formatında bir _ref oluşturuyoruz
  const imageRef = `image-${imageId}-${dimensions}-jpg`;  // PNG formatını JPEG'ye çeviriyoruz

  const url = imageBuilder
    .image({ _ref: imageRef })  // Yeni oluşturduğumuz _ref değerini kullanıyoruz
    .auto("format")
    .width(Math.min(width, 2000))  // Maksimum genişlik 2000 ile sınırlı
    .url();

  // İşlenmiş URL'e ek işlem yapabiliriz (örneğin, query parametreleri ekleme)
  const processedUrl = `${url}&someQuery=example`;

  return {
    src: processedUrl,
    width: width,
    height: height,
  };
};
