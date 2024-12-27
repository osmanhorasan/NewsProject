import { Model } from "sequelize";
import IBaseStatus from "./baseStatus.interface";

export default interface IBaseResponseReadlist<TModelAttributes extends {} = any, TCreationAttributes extends {} = TModelAttributes> extends IBaseStatus {
    items: Model<TModelAttributes, TCreationAttributes>[], // Array of models
    page: number,
    size: number,
    total: number
}

