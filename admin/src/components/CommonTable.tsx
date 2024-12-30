/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, ReactNode, useCallback, useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { debounce } from "lodash";
import Swal from "sweetalert2";
import { FaAngleDown, FaAngleUp, FaEdit, FaEye, FaTrash } from "react-icons/fa";
import TableExportComponent, { TableColumn } from "./TableExportComponent";
import { Loading } from "./Loading";
import PaginationCommon from "./PaginationCommon";
import { PaginationType } from "../types/globals";
import { Button } from "antd";

export interface GlobalTableProps<T> {
  className: string;
  columns: TableColumn<T>[];
  fetchData: (params: URLSearchParams) => Promise<{
    data: T[];
    pagination: PaginationType;
  }>;
  onDelete?: (id: number) => Promise<void>;
  onDeleteAll?: () => Promise<void>;
  onEditNavigate?: (id: number) => void;
  onAddNavigate?: () => void;
  onShowNavigate?: (id: number) => void;
  exportLabel?: string;
  filterCustomRender?: (
    onSearchParams: (params: URLSearchParams) => void
  ) => string | ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const GlobalTable: FC<GlobalTableProps<any>> = ({
  className,
  columns,
  fetchData,
  onDelete,
  onDeleteAll,
  onEditNavigate,
  onAddNavigate,
  onShowNavigate,
  filterCustomRender,
  exportLabel,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [orderBy, setOrderBy] = useState<string | null>(null);
  const [orderType, setOrderType] = useState<"asc" | "desc">("asc");
  const [pagination, setPagination] = useState<PaginationType>();
  const [searchParams, setSearchParams] = useState(new URLSearchParams());
  const [searchValue, setSearchValue] = useState("");

  const handleSort = (column: string) => {
    console.log(column, "/", orderBy);
    if (orderBy === column) {
      setOrderType(orderType === "asc" ? "desc" : "asc");
    } else {
      setOrderBy(column);
      setOrderType("asc");
    }

    const params = new URLSearchParams(searchParams);
    params.set("order_by", column);
    params.set("order_type", orderType === "asc" ? "desc" : "asc");
    setSearchParams(params);
  };

  const handleDelete = async (id: number) => {
    if (!onDelete) return;
    try {
      const result = await Swal.fire({
        title: "Sil",
        text: `Silmek istediğinize emin misiniz?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Evet",
        cancelButtonText: "Hayır",
      });
      if (!result.isConfirmed) return;
      await onDelete(id);
      fetchTableData();
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Hata",
        text: "Bir hata oluştu. Lütfen tekrar deneyin.",
        icon: "error",
      });
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const debouncedSearch = useCallback(
    debounce((search) => {
      console.log("search", search);
      const params = new URLSearchParams(searchParams);
      params.set("search", search || "");
      console.log(params.get("search"));
      setSearchParams(params);
    }, 500),
    [searchParams]
  );

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
    setSearchValue("");
  };

  const fetchTableData = async () => {
    setIsLoading(true);
    try {
      const { data, pagination } = await fetchData(searchParams);
      setData(data);
      setPagination(pagination);
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Hata",
        text: "Bir hata oluştu. Lütfen tekrar deneyin. 1",
        icon: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTableData();
  }, [searchParams]);

  return (
    <div className={`card ${className}`}>
      <div className="card-header border-0 pt-5 d-flex justify-content-between align-items-start flex-column">
        <h3 className="card-title align-items-start flex-column">
          <span className="card-label fw-bold fs-3 mb-1">{exportLabel}</span>
          <span className="text-muted mt-1 fw-semibold fs-7">
            {pagination?.total} adet bulundu
          </span>
        </h3>

        <div className="d-flex justify-content-between align-items-center w-100 gap-2">
          <TableExportComponent
            data={data || []}
            tableColumns={columns || []}
          />
          <div className="d-flex justify-content-center align-items-center flex-column flex-md-row gap-md-2">
            <Button variant="filled" color="danger" onClick={clearFilters}>
              Filtreleri Temizle
            </Button>
            {onAddNavigate && (
              <Button variant="filled" color="primary" onClick={onAddNavigate}>
                {"Ekle"}
              </Button>
            )}
          </div>
        </div>
        <div className="py-3 py-5 w-100 tw-flex tw-justify-between gap-5">
          <Form.Control
            value={searchValue}
            onChange={handleSearchChange}
            type="text"
            placeholder="Ara"
            className="tw-max-w-[320px]"
          />
          <div className="tw-flex tw-items-center gap-3">
            {filterCustomRender && filterCustomRender(setSearchParams)}
            {onDeleteAll && (
              <Button variant="solid" color="danger" onClick={onDeleteAll}>
                Tümünü Sil
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="card-body py-3">
        {isLoading && <Loading />}
        <div className="table-responsive overflow-auto">
          <table className="table align-middle table-striped gs-0 gy-4 border">
            <thead className="border border-bottom-2">
              <tr className="fw-bold">
                {columns.map((column) => (
                  <th
                    key={column.key.toString()}
                    onClick={() => handleSort(column.key.toString())}
                    className="cursor-pointer ps-4 tw-text-nowrap"
                  >
                    {column.title}{" "}
                    {orderBy === column.key &&
                      (orderType === "asc" ? <FaAngleUp /> : <FaAngleDown />)}
                  </th>
                ))}
                <th className="min-w-150px rounded-end text-center">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody>
              {data &&
                data.length > 0 &&
                data.map((item) => (
                  <tr key={item.id}>
                    {columns.map((column) => (
                      <td key={column.key.toString()} className="ps-4 ">
                        {
                          <p className="tw-line-clamp-1">
                            {column.customRender
                              ? column.customRender(item[column.key], item)
                              : item[column.key]}
                          </p>
                        }
                      </td>
                    ))}
                    <td className="text-center ps-4 tw-flex tw-items-center gap-1 tw-justify-center px-2">
                      {onEditNavigate && (
                        <Button
                          variant="filled"
                          color="primary"
                          onClick={() => onEditNavigate(item.id)}
                        >
                          <FaEdit />
                        </Button>
                      )}
                      {onShowNavigate && (
                        <Button
                          variant="filled"
                          color="default"
                          onClick={() => onShowNavigate(item.id)}
                        >
                          <FaEye />
                        </Button>
                      )}
                      {onDelete && (
                        <Button
                          variant="filled"
                          color="danger"
                          onClick={() => handleDelete(item.id)}
                        >
                          <FaTrash />
                        </Button>
                      )}
                      {/* <DropdownButton
                        id="dropdown-basic-button"
                        title="İşlemler"
                      >
                        {onEditNavigate && (
                          <Dropdown.Item
                            onClick={() => onEditNavigate(item.id)}
                          >
                            Düzenle
                          </Dropdown.Item>
                        )}
                        {onShowNavigate && (
                          <Dropdown.Item
                            onClick={() => onShowNavigate(item.id)}
                          >
                            Görüntüle
                          </Dropdown.Item>
                        )}
                        {onDelete && (
                          <Dropdown.Item
                            onClick={() => handleDelete(item.id)}
                            className="text-danger"
                          >
                            Sil
                          </Dropdown.Item>
                        )}
                      </DropdownButton> */}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      <PaginationCommon
        onSearchParams={setSearchParams}
        pagination={pagination}
      />
    </div>
  );
};

export { GlobalTable };
