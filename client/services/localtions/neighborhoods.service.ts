import ApiClient from "../ApiClient";
import IBaseResponseRead from "@/interfaces/base/baseResponseRead.interface";
import IMahalleler from "@/interfaces/locations/mahalleler.interface";
import IBaseRequestReadList from "@/interfaces/base/baseRequestReadList.interface";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = "mahalleler"

const api = new ApiClient(`${baseURL}/${path}`);

// #GET
export const getNeighborhoods = (body: IBaseRequestReadList): Promise<IBaseResponseReadlist<IMahalleler, IMahalleler>> => api.get<IBaseResponseReadlist<IMahalleler, IMahalleler>>("/readlist", body);

// #CREATE
export const createNeighborhood = (body: Omit<IBaseResponseRead<IMahalleler, IMahalleler>, "id">): Promise<IBaseResponseRead<IMahalleler, IMahalleler>> =>
    api.post<IBaseResponseRead<IMahalleler, IMahalleler>>("/create", body);

// #UPDATE
export const updateNeighborhood = (id: number, body: Partial<IBaseResponseRead<IMahalleler, IMahalleler>>): Promise<IBaseResponseRead<IMahalleler, IMahalleler>> =>
    api.put<IBaseResponseRead<IMahalleler, IMahalleler>>(`/update/${id}`, body);

// #DELETE
export const deleteNeighborhood = (id: number): Promise<IBaseResponseRead<IMahalleler, IMahalleler>> => api.delete<IBaseResponseRead<IMahalleler, IMahalleler>>(`/delete/${id}`);
