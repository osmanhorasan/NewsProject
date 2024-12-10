import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import ISehirler from "@/interfaces/locations/sehirler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "sehirler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getCities = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<ISehirler, ISehirler>> => api.get<IBaseResponseReadlist<ISehirler, ISehirler>>("/readlist", body);

// #CREATE
export const createCity = (body: Omit<IBaseResponseRead<ISehirler, ISehirler>, "id">): Promise<IBaseResponseRead<ISehirler, ISehirler>> =>
    api.post<IBaseResponseRead<ISehirler, ISehirler>>("/create", body);

// #UPDATE
export const updateCity = (id: number, body: Partial<IBaseResponseRead<ISehirler, ISehirler>>): Promise<IBaseResponseRead<ISehirler, ISehirler>> =>
    api.put<IBaseResponseRead<ISehirler, ISehirler>>(`/update/${id}`, body);

// #DELETE
export const deleteCity = (id: number): Promise<IBaseResponseRead<ISehirler, ISehirler>> => api.delete<IBaseResponseRead<ISehirler, ISehirler>>(`/delete/${id}`);
