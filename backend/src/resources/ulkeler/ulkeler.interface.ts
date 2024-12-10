import IBase from "@/utils/interfaces/base/base.interface";

export default interface IUlkeler extends IBase {
    ulke_kodu:string
    ulke_title:string
    ulke_alan_kodu:string
    ulke_aciklama:string

}
