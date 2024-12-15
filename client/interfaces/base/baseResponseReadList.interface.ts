import { Model } from "sequelize";
import IBaseStatus from "./baseStatus.interface";

export default interface IBaseResponseReadlist<T> extends IBaseStatus {
    items: T[], // Array of models
    page: number,
    size: number,
    total: number
}

