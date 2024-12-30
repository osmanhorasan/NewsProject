export default interface IBaseRequestReadList {
    page: number;
    size: number;
    total: number;
    filters: any;
    order_by?: any;
    order_type?: any;
    search:any
}
