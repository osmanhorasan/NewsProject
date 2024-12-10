import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import Iİlceler from "@/interfaces/locations/ilceler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "ilceler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getDistricts = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<Iİlceler, Iİlceler>> => api.get<IBaseResponseReadlist<Iİlceler, Iİlceler>>("/readlist", body);

// #CREATE
export const createDistrict = (body: Omit<IBaseResponseRead<Iİlceler, Iİlceler>, "id">): Promise<IBaseResponseRead<Iİlceler, Iİlceler>> =>
    api.post<IBaseResponseRead<Iİlceler, Iİlceler>>("/create", body);

// #UPDATE
export const updateDistrict = (id: number, body: Partial<IBaseResponseRead<Iİlceler, Iİlceler>>): Promise<IBaseResponseRead<Iİlceler, Iİlceler>> =>
    api.put<IBaseResponseRead<Iİlceler, Iİlceler>>(`/update/${id}`, body);

// #DELETE
export const deleteDistrict = (id: number): Promise<IBaseResponseRead<Iİlceler, Iİlceler>> => api.delete<IBaseResponseRead<Iİlceler, Iİlceler>>(`/delete/${id}`);
