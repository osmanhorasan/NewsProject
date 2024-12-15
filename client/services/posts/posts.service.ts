import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "yazilar"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getPosts = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<IYazilar>> => api.get<IBaseResponseReadlist<IYazilar>>("/readlist", body);

// #CREATE
export const createPost = (body: Omit<IYazilar, "id">): Promise<IBaseResponseRead<IYazilar>> =>
  api.post<IBaseResponseRead<IYazilar>>("/create", body);

// #UPDATE
export const updatePost = (id: number, body: Partial<IYazilar>): Promise<IBaseResponseRead<IYazilar>> =>
  api.put<IBaseResponseRead<IYazilar>>(`/update/${id}`, body);

// #DELETE
export const deletePost = (id: number): Promise<IBaseResponseRead<IYazilar>> => api.delete<IBaseResponseRead<IYazilar>>(`/delete/${id}`);
