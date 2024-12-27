import IBase from "../base/base.interface";

export default interface ISehirler extends IBase {
    sehir_ulkekey:number
    sehir_title:string
    sehir_key:number
    sehir_aciklama:string
    sehir_slug:string
}

