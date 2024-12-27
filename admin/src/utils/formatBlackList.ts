import { IFormatBlacList } from "../types/globals";

export const formatBlacListData:IFormatBlacList[] = [
  {
    id: 1,
    value: "Telefon",
  },
  {
    id: 2,
    value: "E-Posta",
  },
  // {
  //   id: 3,
  //   value: "IP Adresi",
  // },
  // {
  //   id: 4,
  //   value: "Vergi Numarası",
  // },
];

export const formatBlacList = (id:number) => {
  return formatBlacListData.find((b) => b.id == id);
};
export const formatBlacListMask = (id:number) => {
  switch (id) {
    case 1:
      return "0(999)9999999";  
    case 2:
      return "";  
    // case 3:
    //   return "099.099.099.099";  
    // case 4:
    //   return "999999999";  
    default:
      break;
  }
};
