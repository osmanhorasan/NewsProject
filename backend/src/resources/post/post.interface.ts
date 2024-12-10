import IBase from "@/utils/interfaces/base/base.interface";

export default interface IPost extends IBase {
    title: string;
    body: string;
}
