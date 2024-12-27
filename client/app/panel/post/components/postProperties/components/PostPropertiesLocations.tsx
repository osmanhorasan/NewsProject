"use client";
import React, { useState, useEffect } from "react";
import { getCountries } from "@/services/localtions/countries.service";
import { filterString } from "@/utils/filterParse";
import { getCities } from "@/services/localtions/cities.service";
import { getDistricts } from "@/services/localtions/districts.service";
import { getNeighborhoods } from "@/services/localtions/neighborhoods.service";
import { getStreetsAvenues } from "@/services/localtions/streetsavenues.service";
import IUlkeler from "@/interfaces/locations/ulkeler.interface";
import ISehirler from "@/interfaces/locations/sehirler.interface";
import IMahalleler from "@/interfaces/locations/mahalleler.interface";
import IIlceler from "@/interfaces/locations/ilceler.interface";
import ISokaklarcaddeler from "@/interfaces/locations/sokaklarcaddeler.interface";


const PostPropertiesLocations = () => {
    const [countries, setCountries] = useState<IUlkeler[]>([]);
    const [cities, setCities] = useState<ISehirler[]>([]);
    const [districts, setDistricts] = useState<IIlceler[]>([]);
    const [neighborhoods, setNeighborhoods] = useState<IMahalleler[]>([]);
    const [streetsAvenues, setStreetsAvenues] = useState<ISokaklarcaddeler[]>([]);

    const [selectedCountry, setSelectedCountry] = useState<number | null>(null);
    const [selectedCity, setSelectedCity] = useState<number | null>(null);
    const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
    const [selectedNeighborhood, setSelectedNeighborhood] = useState<number | null>(null);

    useEffect(() => {
        getCountries({ page: 1, size: 25, filters: filterString({ id: 223 }) })
            .then((response) => setCountries(response.items))
            .catch((error) => console.error("Error fetching countries:", error));
        handleCountryChange()
    }, []);



    const handleCountryChange = () => {
        const countryId = 223;
        setSelectedCountry(countryId);
        setSelectedCity(null);
        setSelectedDistrict(null);
        setSelectedNeighborhood(null);
        setCities([]);
        setDistricts([]);
        setNeighborhoods([]);
        setStreetsAvenues([]);

        getCities({ page: 1, size: 25, filters: filterString({ sehir_ulkekey: countryId }) })
            .then((response) => setCities(response.items))
            .catch((error) => console.error("Error fetching cities:", error));
    };

    const handleCityChange = (e) => {
        const cityKey = e.target.value;
        setSelectedCity(cityKey);
        setSelectedDistrict(null);
        setSelectedNeighborhood(null);
        setDistricts([]);
        setNeighborhoods([]);
        setStreetsAvenues([]);

        getDistricts({ page: 1, size: 25, filters: filterString({ ilce_sehirkey: cityKey }) })
            .then((response) => setDistricts(response.items))
            .catch((error) => console.error("Error fetching districts:", error));
    };

    const handleDistrictChange = (e) => {
        const districtKey = e.target.value;
        setSelectedDistrict(districtKey);
        setSelectedNeighborhood(null);
        setNeighborhoods([]);
        setStreetsAvenues([]);

        getNeighborhoods({ page: 1, size: 25, filters: filterString({ mahalle_ilcekey: districtKey }) })
            .then((response) => setNeighborhoods(response.items))
            .catch((error) => console.error("Error fetching neighborhoods:", error));
    };

    const handleNeighborhoodChange = (e) => {
        const neighborhoodKey = e.target.value;
        setSelectedNeighborhood(neighborhoodKey);
        setStreetsAvenues([]);

        getStreetsAvenues({ page: 1, size: 25, filters: filterString({ sokak_cadde_mahallekey: neighborhoodKey }) })
            .then((response) => setStreetsAvenues(response.items))
            .catch((error) => console.error("Error fetching streets/avenues:", error));
    };

    return (
        <div className="gap-5 flex flex-col border p-2 rounded-sm">
            {/* <select name="ulkeler" className="w-full border h-[38px] hidden">
                <option value="">Ülke Seç</option>
                {countries.map((country) => (
                    <option key={country.id} value={country.id}>
                        {country.ulke_title}
                    </option>
                ))}
            </select> */}

            <select name="sehirler" className="w-full border h-[38px]" onChange={handleCityChange} disabled={!selectedCountry}>
                <option value="">Şehir Seç</option>
                {cities.map((city) => (
                    <option key={city.sehir_key} value={city.sehir_key}>
                        {city.sehir_title}
                    </option>
                ))}
            </select>

            <select name="ilceler" className="w-full border h-[38px]" onChange={handleDistrictChange} disabled={!selectedCity}>
                <option value="">İlçe Seç</option>
                {districts.map((district) => (
                    <option key={district.ilce_key} value={district.ilce_key}>
                        {district.ilce_title}
                    </option>
                ))}
            </select>

            {/* <select name="mahalleler" className="w-full border h-[38px]" onChange={handleNeighborhoodChange} disabled={!selectedDistrict}>
                <option value="">Mahalle Seç</option>
                {neighborhoods.map((neighborhood) => (
                    <option key={neighborhood.mahalle_key} value={neighborhood.mahalle_key}>
                        {neighborhood.mahalle_title}
                    </option>
                ))}
            </select>

            <select name="sokaklarcaddeler" className="w-full border h-[38px]" disabled={!selectedNeighborhood}>
                <option value="">Sokak/Cadde Seç</option>
                {streetsAvenues.map((street) => (
                    <option key={street.id} value={street.id}>
                        {street.sokak_cadde_title}
                    </option>
                ))}
            </select> */}
            <input type="hidden" name="path" value={`${cities.find(c => c.sehir_key == selectedCity)?.sehir_slug}/${districts.find(c => c.ilce_key == selectedDistrict)?.ilce_slug}`} />
        </div>
    );
};

export default PostPropertiesLocations;
