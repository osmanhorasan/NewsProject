import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import IUlkeler from "@/interfaces/locations/ulkeler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "ulkeler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getCountries = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<IUlkeler>> => api.get<IBaseResponseReadlist<IUlkeler>>("/readlist", body);

// #CREATE
export const createCountry = (body: Omit<IUlkeler, "id">): Promise<IBaseResponseRead<IUlkeler>> =>
  api.post<IBaseResponseRead<IUlkeler>>("/create", body);

// #UPDATE
export const updateCountry = (id: number, body: Partial<IUlkeler>): Promise<IBaseResponseRead<IUlkeler>> =>
  api.put<IBaseResponseRead<IUlkeler>>(`/update/${id}`, body);

// #DELETE
export const deleteCountry = (id: number): Promise<IBaseResponseRead<IUlkeler>> => api.delete<IBaseResponseRead<IUlkeler>>(`/delete/${id}`);
