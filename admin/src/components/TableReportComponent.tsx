import React, { useEffect, useState } from "react";
import { IDataObjectKeyTranslations, IHead } from "../types/globals";

interface ITableReportComponent {
  allReports: Record<string, unknown>;
  heads: IHead[];
  dataTypes?: string[];
  dataObjectKeyTranslations?: IDataObjectKeyTranslations[];
  layout?: "user" | "company" | "advert";
}

const TableReportComponent: React.FC<ITableReportComponent> = ({
  allReports,
  heads,
  dataTypes,
  dataObjectKeyTranslations,
  layout,
}) => {
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1024);      
    };

    // İlk çalıştırma
    handleResize();

    // Dinleyici ekleme
    window.addEventListener("resize", handleResize);

    // Temizleme
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const containerStyle = isMobileView
    ? { display: "block" }
    : {
        display: "grid",
        gridTemplateColumns: `repeat(2, 1fr)`,
        gridTemplateRows: `auto`,
        gridGap: "10px",
      };

  return (
    <div className="mb-5 mb-xl-8 g-4" style={containerStyle}>
      <div
        className="card"
        style={{
          gridColumn: isMobileView ? "auto" : "span 2",
          gridRow: isMobileView ? "auto" : "span 1",
          height: "fit-content",
        }}
      >
        <div className="card-header">
          <p className="card-title fw-bold fs-3">Kullanıcı Raporları</p>
        </div>
      </div>
      {Object.entries(allReports).map(([reportKey, reportData], index) => (
        <div
          className="card"
          key={reportKey}
          style={{
            gridRow:
              layout === "company" && (index === 0 || index === 4) && !isMobileView
                ? "span 3"
                : "span 1",
          }}
        >
          <div className="card-body p-4">
            <div
              className="table-responsive overflow-auto"
              style={{
                maxHeight: "480px",
                overflow: "auto",
                height: "100%",
                position: "relative",
              }}
            >
              <table className="table align-middle gs-0 gy-4">
                <thead
                  className="table-light border-bottom-1"
                  style={{ position: "sticky", top: 0 }}
                >
                  <tr className="fw-bolder">
                    <th className="ps-2 fs-5">{heads[index].title}</th>
                    <th className="text-end pe-2 fs-5 text-center">
                      {heads[index].countTitle}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(reportData)
                    ? reportData.map((item, rowIndex) =>
                        dataTypes?.includes(reportKey) ? (
                          <React.Fragment key={rowIndex}>
                            {Object.entries(item).map(([itemKey, itemValue]) => (
                              <tr key={itemKey} className="border-bottom">
                                <td className="ps-2">
                                  {
                                    dataObjectKeyTranslations?.find(
                                      (dokt) => dokt.title === itemKey
                                    )?.translation
                                  }
                                </td>
                                <td className="pe-2 text-center">
                                  {itemValue as React.ReactNode}
                                </td>
                              </tr>
                            ))}
                          </React.Fragment>
                        ) : (
                          <tr key={rowIndex} className="border-bottom">
                            {Object.values(item).map((val, i) => (
                              <td
                                key={i}
                                className={i === 0 ? "ps-2" : "pe-2 text-center"}
                              >
                                {val as React.ReactNode}
                              </td>
                            ))}
                          </tr>
                        )
                      )
                    : reportData instanceof Object &&
                      Object.entries(reportData).map(
                        ([itemKey, itemValue], itemIndex) => (
                          <tr key={itemIndex} className="border-bottom">
                            <td className="ps-2">
                              {
                                dataObjectKeyTranslations?.find(
                                  (dokt) => dokt.title === itemKey
                                )?.translation
                              }
                            </td>
                            <td className="pe-2 text-center">
                              {itemValue as React.ReactNode}
                            </td>
                          </tr>
                        )
                      )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TableReportComponent;
