import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import IUlkeler from "@/interfaces/locations/ulkeler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "ulkeler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getCountries = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<IUlkeler, IUlkeler>> => api.get<IBaseResponseReadlist<IUlkeler, IUlkeler>>("/readlist", body);

// #CREATE
export const createCountry = (body: Omit<IBaseResponseRead<IUlkeler, IUlkeler>, "id">): Promise<IBaseResponseRead<IUlkeler, IUlkeler>> =>
  api.post<IBaseResponseRead<IUlkeler, IUlkeler>>("/create", body);

// #UPDATE
export const updateCountry = (id: number, body: Partial<IBaseResponseRead<IUlkeler, IUlkeler>>): Promise<IBaseResponseRead<IUlkeler, IUlkeler>> =>
  api.put<IBaseResponseRead<IUlkeler, IUlkeler>>(`/update/${id}`, body);

// #DELETE
export const deleteCountry = (id: number): Promise<IBaseResponseRead<IUlkeler, IUlkeler>> => api.delete<IBaseResponseRead<IUlkeler, IUlkeler>>(`/delete/${id}`);
