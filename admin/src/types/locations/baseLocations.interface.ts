import IIlceler from "./ilceler.interface"
import IMahalleler from "./mahalleler.interface"
import ISehirler from "./sehirler.interface"
import ISokaklarcaddeler from "./sokaklarcaddeler.interface"
import IUlkeler from "./ulkeler.interface"

export interface IBaseLocationIds {
    ulke: number
    sehir: number
    ilce: number
    mahalle: number
    sokakcadde: number
}
export interface IBaseLocations {
    ulke: IUlkeler
    sehir: ISehirler
    ilce: IIlceler
    mahalle: IMahalleler
    sokakcadde: ISokaklarcaddeler
}