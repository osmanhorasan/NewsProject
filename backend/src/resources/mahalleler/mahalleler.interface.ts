import IBase from "@/utils/interfaces/base/base.interface";

export default interface IMahalleler extends IBase {
    mahalle_ilcekey:number
    mahalle_title:string
    mahalle_key:number
    mahalle_aciklama:string
    mahalle_slug:string
}
