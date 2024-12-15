import Link from "next/link";
import Label from "@/components/ui/label";
import { IBaseLocations } from "@/interfaces/locations/baseLocations.interface";

export default function LocationsLabel({
  locations,
  nomargin = false
}: {
  locations: IBaseLocations;
  nomargin: boolean;
}) {
  // locationCategories array'inin tüm değerlerini alıyoruz
  const locationCategories = [
    locations.ulke,
    locations.sehir,
    locations.ilce,
    locations.mahalle,
    locations.sokakcadde
  ];

  return (
    <div className="flex gap-3">
      {locationCategories.map((categoryArray, index) => {
        // categoryArray her zaman bir dizi olmalıdır, bu yüzden diziyi kontrol ediyoruz
        if (Array.isArray(categoryArray) && categoryArray.length > 0) {
          return categoryArray.map((category, categoryIndex) => (
            <Link
              href={`/category/${category.ulke_kodu || category.sehir_key || category.ilce_key || category.mahalle_key || category.sokak_cadde_mahallekey}`}
              key={`${index}-${categoryIndex}`}
            >
              <Label nomargin={nomargin} color={category.color || 'defaultColor'}>
                {category.ulke_title || category.sehir_title || category.ilce_title || category.mahalle_title || category.sokak_cadde_title}
              </Label>
            </Link>
          ));
        }
        return null; // Eğer categoryArray boşsa veya bir dizi değilse, hiçbir şey render edilmez
      })}


      <ol className="flex flex-wrap items-center whitespace-nowrap py-3">
        {
          locations.ulke && <li className="inline-flex items-center">
            <Link href={`/category/${locations.ulke.ulke_title}`} className="text-xs text-gray-400 dark:text-gray-600 ">
              {locations.ulke.ulke_title}
            </Link>
            <svg className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </li>
        }
        {
          locations.sehir && <li className="inline-flex items-center">
            <Link href={`/category/${locations.sehir.sehir_title}`} className="text-xs text-gray-400 dark:text-gray-600">
              {locations.sehir.sehir_title}
            </Link>
            <svg className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </li>
        }
        {
          locations.ilce && <li className="inline-flex items-center">
            <Link href={`/category/${locations.ilce.ilce_title}`} className="text-xs text-gray-400 dark:text-gray-600">
              {locations.ilce.ilce_title}
            </Link>
            <svg className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </li>
        }
        {
          locations.mahalle && <li className="inline-flex items-center">
            <Link href={`/category/${locations.mahalle.mahalle_title}`} className="text-xs text-gray-400 dark:text-gray-600">
              {locations.mahalle.mahalle_title}
            </Link>
            {locations.mahalle && <svg className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"></path>
            </svg>}
          </li>
        }
        {
          locations.sokakcadde && <li className="inline-flex items-center">
            <Link href={`/category/${locations.sokakcadde.sokak_cadde_title}`} className="text-xs text-gray-400 dark:text-gray-600">
              {locations.sokakcadde.sokak_cadde_title}
            </Link>
            {locations.sokakcadde && <svg className="shrink-0 mx-2 size-4 text-gray-400 dark:text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"></path>
            </svg>}
          </li>
        }

      </ol>
    </div>
  );
}
