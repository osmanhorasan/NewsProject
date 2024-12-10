"use client"
import React from 'react'
import { getCountries } from "@/services/localtions/countries.service";
import { filterString } from "@/utils/filterParse";
import { useEffect } from "react";
const PostPropertiesLocations = () => {
    useEffect(() => {
        getCountries({
            page: 1,
            size: 25,
            filters: filterString({
                id:223
            }),
        })
            .then((countries) => console.log("Ülkeler:", countries))
            .catch((error) => console.error("Hata:", error));
    }, []);
    return (
        <div className="gap-5 flex flex-col">
            <select name="ulkeler" id="" className="w-full border h-[38px]"></select>
            <select name="sehirler" id="" className="w-full border h-[38px]"></select>
            <select name="ilceler" id="" className="w-full border h-[38px]"></select>
            <select name="mahalleler" id="" className="w-full border h-[38px]"></select>
            <select name="sokaklarcaddeler" id="" className="w-full border h-[38px]"></select>
        </div>
    )
}

export default PostPropertiesLocations
