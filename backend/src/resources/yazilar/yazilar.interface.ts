import IBase from "@/utils/interfaces/base/base.interface";

export default interface IYazilar extends IBase {
    baslik: string
    slug: string
    ozet: string
    yazar_id: number
    ana_dosya: string
    published: string
    onecikar: number,
    icerik: string,
    path: string,
    ulke_id:number,
    sehir_key:number,
    ilce_key:number,
    mahalle_key:number,
    sokak_cadde_id:number,
    etiketler: string
    kategori: number,
    videourl:string
}
