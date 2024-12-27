import { Model } from "sequelize";
import IBaseStatus from "./baseStatus.interface";

export default interface IBaseResponseRead<TModelAttributes extends {} = any, TCreationAttributes extends {} = TModelAttributes> extends IBaseStatus {
    items: Model<TModelAttributes, TCreationAttributes>, // Array of models
}

