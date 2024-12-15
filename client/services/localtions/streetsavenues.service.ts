import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import ISokaklarcaddeler from "@/interfaces/locations/sokaklarcaddeler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "sokaklarcaddeler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getStreetsAvenues = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<ISokaklarcaddeler>> => api.get<IBaseResponseReadlist<ISokaklarcaddeler>>("/readlist", body);

// #CREATE
export const createStreetAvenue = (body: Omit<ISokaklarcaddeler, "id">): Promise<IBaseResponseRead<ISokaklarcaddeler>> =>
    api.post<IBaseResponseRead<ISokaklarcaddeler>>("/create", body);

// #UPDATE
export const updateStreetAvenue = (id: number, body: Partial<ISokaklarcaddeler>): Promise<IBaseResponseRead<ISokaklarcaddeler>> =>
    api.put<IBaseResponseRead<ISokaklarcaddeler>>(`/update/${id}`, body);

// #DELETE
export const deleteStreetAvenue = (id: number): Promise<IBaseResponseRead<ISokaklarcaddeler>> => api.delete<IBaseResponseRead<ISokaklarcaddeler>>(`/delete/${id}`);
