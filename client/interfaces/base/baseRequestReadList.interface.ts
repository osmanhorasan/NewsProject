export default interface IBaseRequestReadList {
    page: number,
    size: number,
    total?: number,
    filters: any
}