import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import ISehirler from "@/interfaces/locations/sehirler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "sehirler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getCities = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<ISehirler>> => api.get<IBaseResponseReadlist<ISehirler>>("/readlist", body);

// #CREATE
export const createCity = (body: Omit<ISehirler, "id">): Promise<IBaseResponseRead<ISehirler>> =>
    api.post<IBaseResponseRead<ISehirler>>("/create", body);

// #UPDATE
export const updateCity = (id: number, body: Partial<ISehirler>): Promise<IBaseResponseRead<ISehirler>> =>
    api.put<IBaseResponseRead<ISehirler>>(`/update/${id}`, body);

// #DELETE
export const deleteCity = (id: number): Promise<IBaseResponseRead<ISehirler>> => api.delete<IBaseResponseRead<ISehirler>>(`/delete/${id}`);
