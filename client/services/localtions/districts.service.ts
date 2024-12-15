import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import Iİlceler from "@/interfaces/locations/ilceler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "ilceler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getDistricts = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<Iİlceler>> => api.get<IBaseResponseReadlist<Iİlceler>>("/readlist", body);

// #CREATE
export const createDistrict = (body: Omit<Iİlceler, "id">): Promise<IBaseResponseRead<Iİlceler>> =>
    api.post<IBaseResponseRead<Iİlceler>>("/create", body);

// #UPDATE
export const updateDistrict = (id: number, body: Partial<Iİlceler>): Promise<IBaseResponseRead<Iİlceler>> =>
    api.put<IBaseResponseRead<Iİlceler>>(`/update/${id}`, body);

// #DELETE
export const deleteDistrict = (id: number): Promise<IBaseResponseRead<Iİlceler>> => api.delete<IBaseResponseRead<Iİlceler>>(`/delete/${id}`);
