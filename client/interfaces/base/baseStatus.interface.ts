import IErrorMessage from "./baseErrorMessage.interface";

export default interface IBaseStatus {
    status: 'success' | 'failed',
    isOk: boolean,
    errorMessages: IErrorMessage[]
}
