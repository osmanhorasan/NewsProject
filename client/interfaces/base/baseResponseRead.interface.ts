import { Model } from "sequelize";
import IBaseStatus from "./baseStatus.interface";

export default interface IBaseResponseRead<T> extends IBaseStatus {
    items: T
}

