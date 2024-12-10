import IBase from '@/utils/interfaces/base/base.interface';
import IBaseStatus from '@/utils/interfaces/base/baseStatus.interface';

export interface IUserCreateRequest extends IBase {
    name: string;
    surname: string;
    email: string;
    password: string;
    role: string;
}

export interface IUserCreateResponse extends IBase, IBaseStatus {
    id: number | undefined
}
export interface IUserLoginResponse extends IBase, IBaseStatus {}


