/* eslint-disable @typescript-eslint/no-explicit-any */

import IBaseRequestReadList from "../../../types/base/baseRequestReadList.interface";
import IBaseResponseRead from "../../../types/base/baseResponseRead.interface";
import IBaseResponseReadlist from "../../../types/base/baseResponseReadList.interface";
import ApiClient from "../../../utils/ApiClient";
import IData from "./_module";

const baseURL = "http://localhost:5001/api";
const path = "sehirler";

const GET_DATA = `/readlist`;
const CREATE_DATA = `/create/`;
const UPDATE_DATA = `/update/`;
const DELETE_DATA = `/delete/`;

const api = new ApiClient(`${baseURL}/${path}`);

export const getData = (
  body: IBaseRequestReadList
): Promise<IBaseResponseReadlist<IData>> =>
  api.get<IBaseResponseReadlist<IData>>(GET_DATA, body);

// #CREATE
export const createData = (
  body: Omit<IData, "id">
): Promise<IBaseResponseRead<IData>> =>
  api.post<IBaseResponseRead<IData>>(CREATE_DATA, body);

// #UPDATE
export const updateData = (
  id: number,
  body: Partial<IData>
): Promise<IBaseResponseRead<IData>> =>
  api.put<IBaseResponseRead<IData>>(`${UPDATE_DATA}${id}`, body);

// #DELETE
export const deleteData = (id: number): Promise<IBaseResponseRead<IData>> =>
  api.delete<IBaseResponseRead<IData>>(`${DELETE_DATA}${id}`);
