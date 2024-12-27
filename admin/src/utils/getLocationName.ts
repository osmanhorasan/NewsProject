import axios from "axios";

interface NominatimResponse {
  display_name: string;
  error?: string;
}

export async function getLocationName(
  latitude: number | undefined,
  longitude: number | undefined
): Promise<string> {
  if (!latitude || !longitude) {
    return "Konum bilgisi alınamadı";
  }
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;

  try {
    const response = await axios.get<NominatimResponse>(url, {
      headers: {
        "User-Agent": "isbul/1.0", // Nominatim API kullanım politikası gereği
      },
    });

    if (response.data.error) {
      console.log("Location name could not be fetched", response.data.error);
      return "Konum bilgisi alınamadı";
    }

    return response.data.display_name;
  } catch (error) {
    console.error("Location name could not be fetched", error);
    return "Konum bilgisi alınamadı";
  }
}
