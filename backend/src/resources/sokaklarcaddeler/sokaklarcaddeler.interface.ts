import IBase from "@/utils/interfaces/base/base.interface";

export default interface ISokaklarcaddeler extends IBase {
    sokak_cadde_title:string
    sokak_cadde_mahallekey:number
    sokak_cadde_aciklama:string
    sokak_cadde_slug:string
}
