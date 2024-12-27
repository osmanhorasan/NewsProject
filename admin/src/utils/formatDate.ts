import moment from "moment";

export const formatDate = (dateString: string): string => {
  const date = moment(dateString).local();  // Yerel saat dilimine dönüştür
  return date.format("DD.MM.YYYY HH:mm");
};


export const isValidDate = (dateString: string) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};