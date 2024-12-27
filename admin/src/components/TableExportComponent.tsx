import { Button, ButtonGroup } from "react-bootstrap";
import { CSVLink } from "react-csv";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  customRender?: (value: any, row: T) => string | ReactNode;
}

interface TableExportComponentProps<T> {
  data: T[];
  filename?: string;
  tableColumns: TableColumn<T>[];
  showCopy?: boolean;
  showCSV?: boolean;
  showExcel?: boolean;
  showPDF?: boolean;
  showPrint?: boolean;
  pageOrientation?: "portrait" | "landscape";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TableExportComponent = <T extends Record<string, any>>({
  data,
  filename = "table-data",
  tableColumns,
  showCopy = true,
  showCSV = true,
  showExcel = true,
  showPDF = true,
  showPrint = true,
  pageOrientation = "portrait",
}: TableExportComponentProps<T>) => {
  const getColumnHeaders = () => tableColumns.map((column) => column.title);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatValue = (value: any, column: TableColumn<T>, row: T) => {
    if (column.customRender) {
      return column.customRender(value, row);
    }
    return value;
  };

  const getRowData = (row: T) =>
    tableColumns.map((column) => formatValue(row[column.key], column, row));

  const handleCopy = () => {
    const headers = getColumnHeaders();
    const csvContent = [
      headers.join("\t"),
      ...data.map((row) => getRowData(row).join("\t")),
    ].join("\n");
    navigator.clipboard
      .writeText(csvContent)
      .then(() => alert("Veri panoya kopyalandı!"))
      .catch((err) => console.error("Kopyalama başarısız:", err));
  };

  const handleExcel = () => {
    const ws = XLSX.utils.aoa_to_sheet([
      getColumnHeaders(),
      ...data.map(getRowData),
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  const createPDF = () => {
    const doc = new jsPDF(pageOrientation, "mm", "a4");

    // Türkçe karakter desteği için font ekleme
    doc.addFont(
      "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf",
      "Roboto",
      "normal"
    );
    doc.setFont("Roboto");

    const headers = getColumnHeaders();
    const tableData = data.map(getRowData);

    autoTable(doc, {
      head: [headers],
      body: tableData,
      styles: { font: "Roboto", fontSize: 8 },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontSize: 9,
        fontStyle: "bold",
      },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      margin: { top: 20 },
      didDrawPage: (data) => {
        doc.setFontSize(18);
        doc.setTextColor(40);
        doc.text(filename, data.settings.margin.left, 10);
      },
    });

    return doc;
  };

  const handlePDF = () => {
    const doc = createPDF();
    doc.save(`${filename}.pdf`);
  };

  const handlePrint = () => {
    const doc = createPDF();
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");
  };

  return (
    <ButtonGroup className="rounded flex-wrap">
      {showCopy && (
        <Button
          className="border"
          variant="outline-secondary "
          onClick={handleCopy}
        >
          Kopyala
        </Button>
      )}
      {showCSV && (
        <CSVLink
          data={data.map((row) =>
            tableColumns.reduce(
              (acc, column) => ({
                ...acc,
                [column.title]: formatValue(row[column.key], column, row),
              }),
              {}
            )
          )}
          headers={tableColumns.map((column) => ({
            label: column.title,
            key: column.title,
          }))}
          filename={`${filename}.csv`}
          className="btn btn-outline-secondary border"
        >
          CSV
        </CSVLink>
      )}
      {showExcel && (
        <Button variant="outline-secondary border" onClick={handleExcel}>
          Excel
        </Button>
      )}
      {showPDF && (
        <Button variant="outline-secondary border" onClick={handlePDF}>
          PDF
        </Button>
      )}
      {showPrint && (
        <Button variant="outline-secondary border" onClick={handlePrint}>
          Yazdır
        </Button>
      )}
    </ButtonGroup>
  );
};

export default TableExportComponent;
