import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazarlar from "@/interfaces/author/yazarlar.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "yazarlar"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getAuthors = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<IYazarlar>> => api.get<IBaseResponseReadlist<IYazarlar>>("/readlist", body);

// #CREATE
export const createAuthor = (body: Omit<IYazarlar, "id">): Promise<IBaseResponseRead<IYazarlar>> =>
  api.post<IBaseResponseRead<IYazarlar>>("/create", body);

// #UPDATE
export const updateAuthor = (id: number, body: Partial<IYazarlar>): Promise<IBaseResponseRead<IYazarlar>> =>
  api.put<IBaseResponseRead<IYazarlar>>(`/update/${id}`, body);

// #DELETE
export const deleteAuthor = (id: number): Promise<IBaseResponseRead<IYazarlar>> => api.delete<IBaseResponseRead<IYazarlar>>(`/delete/${id}`);
