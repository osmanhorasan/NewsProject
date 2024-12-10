import IBase from "@/utils/interfaces/base/base.interface";

export default interface IYazilar extends IBase {
    baslik:string
    slug:string
    ozet:string
    yazar_id:number
    ana_dosya:string
    published :Date
    onecikar:boolean,
    icerik:string,
    konumlar:string
    etiketler:string

}
