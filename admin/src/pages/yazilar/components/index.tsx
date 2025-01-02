import { FC } from "react";
import { deleteData, getData } from "./_request";
import { PaginationType } from "../../../types/globals";
import { GlobalTable } from "../../../components/CommonTable";
import { TableColumn } from "../../../components/TableExportComponent";
import IData from "./_module";
import { formatDate } from "../../../utils/formatDate";

type Props = {
  className: string;
};
const YazilarTablo: FC<Props> = ({ className }) => {
  const tableColumns: TableColumn<IData>[] = [
    { key: "id", title: "ID" },
    { key: "baslik", title: "Başlık" },
    {
      key: "ozet",
      title: "Özet",
      customRender: (value) => (
        <span className="tw-max-w-80 tw-line-clamp-1 tw-text-ellipsis">
          {value}
        </span>
      ),
    },
    { key: "path", title: "Yol" },
    { key: "etiketler", title: "Etiketler" },
    {
      key: "created_at",
      title: "Oluşturma Tarihi",
      customRender: (value) => formatDate(value),
    },
    {
      key: "updated_at",
      title: "Güncelleme Tarihi",
      customRender: (value) => formatDate(value),
    },
  ];

  const handleEditNavigate = (id: number) => {
    window.location.href = `/yazilar/edit/${id}`;
  };

  const handleAddNavigate = () => {
    window.location.href = `/yazilar/create`;
  };

  const getAllData = async (
    params: URLSearchParams
  ): Promise<{ data: IData[]; pagination: PaginationType }> => {
    try {
      const response = await getData({
        page: parseInt(params.get("page") || "1"),
        size: parseInt(params.get("size") || "3"),
        total: 0,
        filters: {},
        order_by: params.get("order_by") || "id",
        order_type: params.get("order_type") || "desc",
        search: params.get("search") || "",
      });
      return {
        data: response.items,
        pagination: {
          page: response.page,
          size: response.size,
          total: response.total,
        },
      };
    } catch (error) {
      console.error("Veri çekme işlemi başarısız oldu:", error);
      throw error;
    }
  };
  const onDeleteData = async (id: number): Promise<void> => {
    await deleteData(id);
  };
  return (
    <GlobalTable
      className={className}
      columns={tableColumns}
      fetchData={getAllData}
      onDelete={onDeleteData}
      onEditNavigate={handleEditNavigate}
      onAddNavigate={handleAddNavigate}
      exportLabel="Sanatçılar"
    />
  );
};

export default YazilarTablo;
