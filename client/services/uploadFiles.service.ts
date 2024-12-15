import IBaseStatus from "@/interfaces/base/baseStatus.interface";
import ApiClient from "./ApiClient";
import { AxiosHeaders } from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL
const path = 'uploadFiles'; // Bu doğru path

const api = new ApiClient(`${baseURL}/${path}`);

// Dosya yükleme fonksiyonu
export const uploadFiles = (files: FormData): Promise<string[]> => api.post<string[]>('/upload', files, { headers: new AxiosHeaders().set("Content-Type", "multipart/form-data") });

// Dosya silme fonksiyonu
export const deleteFiles = (filePaths: string[]): Promise<IBaseStatus> => api.delete('/delete', { data: { filePaths }, headers: new AxiosHeaders() });

// Dosya güncelleme fonksiyonu
export const updateFiles = (oldFilePaths: string[], newFiles: FormData): Promise<string[]> => deleteFiles(oldFilePaths).then(response => { if (response.isOk) return uploadFiles(newFiles); return Promise.resolve([]); });




