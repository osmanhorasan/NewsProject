import  { FC } from "react";

import { Pagination } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { PaginationType } from "../types/globals";

interface IPaginationCommon {
  onSearchParams: (params: URLSearchParams) => void;
  pagination: PaginationType | undefined;
}

const PaginationCommon: FC<IPaginationCommon> = ({
  onSearchParams,
  pagination,
}) => {
  const [searchParams] = useSearchParams();

  const lastPage = pagination?.total
    ? Math.ceil(pagination.total / (pagination.size || 25))
    : 1;

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    onSearchParams(params);
  };

  const handleSizeChange = (size: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("size", size.toString());
    params.set("page", "1");
    onSearchParams(params);
  };

  return (
    <div className="d-flex justify-content-between mb-2 p-10">
      <span>
        {pagination?.total || 0} kayıttan{" "}
        {pagination?.page
          ? (pagination.page - 1) * (pagination.size || 25) + 1
          : 1}{" "}
        -{" "}
        {Math.min(
          pagination?.page ? pagination.page * (pagination.size || 25) : 25,
          pagination?.total || 0
        )}{" "}
        arasındaki kayıtlar gösteriliyor
      </span>
      <div className="d-flex align-items-center">
        <Pagination
          className="d-flex justify-content-center mx-5"
          style={{
            flexWrap: "nowrap",
          }}
        >
          {pagination && (
            <>
              {pagination.page > 1 && (
                <>
                  <Pagination.First onClick={() => handlePageChange(1)} />
                  <Pagination.Prev
                    onClick={() => handlePageChange(pagination.page - 1)}
                  />
                </>
              )}
              <Pagination.Item
                onClick={() => handlePageChange(1)}
                active={pagination.page === 1}
              >
                {1}
              </Pagination.Item>
              {pagination.page > 3 && <Pagination.Ellipsis />}
              {Array.from(
                { length: 3 },
                (_, i) => (pagination?.page || 1) + i - 1
              )
                .filter((page) => page > 1 && page < lastPage)
                .map((page) => (
                  <Pagination.Item
                    key={`page-${page}`}
                    onClick={() => handlePageChange(page)}
                    active={page === pagination.page}
                  >
                    {page}
                  </Pagination.Item>
                ))}
              {pagination.page < lastPage - 2 && <Pagination.Ellipsis />}
              {lastPage > 1 && (
                <Pagination.Item
                  onClick={() => handlePageChange(lastPage)}
                  active={pagination.page === lastPage}
                >
                  {lastPage}
                </Pagination.Item>
              )}
              {pagination.page < lastPage && (
                <>
                  <Pagination.Next
                    onClick={() => handlePageChange(pagination.page + 1)}
                  />
                  <Pagination.Last onClick={() => handlePageChange(lastPage)} />
                </>
              )}
            </>
          )}
        </Pagination>
        <select
          name="page"
          id="page"
          onChange={(e) => handleSizeChange(parseInt(e.target.value, 10))}
          className="form-select form-select-sm"
        >
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="500">500</option>
          <option value="1000">1.000</option>
          <option value="10000">10.000</option>
          <option value="100000">100.000</option>
        </select>
      </div>
    </div>
  );
};

export default PaginationCommon;
