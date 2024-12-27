import * as Yup from "yup";
import CommonForm, { FieldConfig } from "../../components/CommonForm";
import { getData } from "./components/_request";
import { getData as getDataSehirler } from "../sehirler/components/_request";
import { getData as getDataIlceler } from "../ilceler/components/_request";
import { Form } from "react-bootstrap";
import ReactQuill from "react-quill";
import { filterString } from "../../utils/filterParse";
import { Select } from "antd";
import type { SelectProps } from "antd";
import { useEffect, useState } from "react";
import ISehirler from "../../types/locations/sehirler.interface";
import IIlceler from "../../types/locations/ilceler.interface";

const options: SelectProps["options"] = [];

const YazilarForm = ({ type }: { type: "edit" | "create" }) => {
  const [sehirler, setSehirler] = useState<ISehirler[]>();
  const [ilceler, setIlceler] = useState<IIlceler[]>();
  const [selectedSehirKey, setSelectedSehirKey] = useState<number>();

  const handleSehirler = async () => {
    const response = await getDataSehirler({
      page: 1,
      size: 81,
      filters: filterString({
        sehir_ulkekey: 223,
      }),
      total: 0,
    });

    if (response.isOk) {
      console.log("Sehirler verisi: ", response.items); // Veriyi kontrol et
      setSehirler(response.items);
    } else {
      console.error("Sehirler verisi alınırken hata oluştu");
    }
  };

  const handleIlceler = async (ilce_sehirkey: number) => {
    const response = await getDataIlceler({
      page: 1,
      size: 81,
      filters: filterString({
        ilce_sehirkey: ilce_sehirkey,
      }),
      total: 0,
    });
    if (response.isOk) setIlceler(response.items);
  };

  useEffect(() => {
    handleSehirler;
  }, []);

  useEffect(() => {
    selectedSehirKey && handleIlceler;
  }, [selectedSehirKey]);

  const fields: FieldConfig[] = [
    {
      name: "ana_dosya",
      label: "Ana Resim",
      type: "custom",
      placeholder: "Ana Resim",
      validation: Yup.mixed().required("Bu alan zorunludur"),
      customRender(formikProps) {
        return (
          <input
            type="file"
            className="form-control form-control-lg form-control-solid mb-3 mb-lg-0"
            placeholder="Ana Resim"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              formikProps.setFieldValue("ana_dosya", e.target.files)
            }
            accept=".jpg, .jpeg, .png, .webp"
          />
        );
      },
    },
    {
      name: "baslik",
      label: "Başlık",
      type: "text",
      placeholder: "başlık",
      validation: Yup.string().required("Bu alan zorunludur"),
    },
    {
      name: "ozet",
      label: "Kısa içerik",
      type: "text",
      placeholder: "içerik özeti",
      validation: Yup.string().required("Bu alan zorunludur"),
    },
    {
      name: "icerik",
      label: "İçerik",
      type: "custom",
      placeholder: "İçerik",
      validation: Yup.string().required("Bu alan zorunludur"),
      customRender(formikProps) {
        return (
          <ReactQuill
            value={formikProps.values.icerik}
            onChange={(value: string) =>
              formikProps.setFieldValue("icerik", value)
            }
            className="mb-10"
            placeholder="İçerik yazınız."
            style={{ minHeight: "200px", height: "300px" }}
          />
        );
      },
    },
    {
      name: "onecikar", // Benzersiz 'name' değeri
      label: "Öne Çıkar",
      type: "custom",
      placeholder: "Öne çıkar",
      validation: Yup.boolean(),
      customRender(formikProps) {
        // Eğer 'onecikar' değeri yoksa, varsayılan olarak 0 değeri kullanılsın
        formikProps.values.onecikar === ""
          ? formikProps.setFieldValue("onecikar", 0)
          : formikProps.values.onecikar;
        console.log(formikProps.values.onecikar);
        return (
          <Form.Check
            checked={formikProps.values.onecikar === 1} // Eğer 'onecikar' 1 ise switch açık olacak
            onChange={(e) =>
              formikProps.setFieldValue("onecikar", e.target.checked ? 1 : 0)
            }
            value={0} // Varsayılan değeri 0 olarak belirtiyoruz
            type={"switch"}
          />
        );
      },
    },
    {
      name: "etiketler", // Benzersiz 'name' değeri
      label: "Haber Etiketleri",
      type: "custom",
      placeholder: "Öne çıkar",
      validation: Yup.boolean(),
      customRender(formikProps) {
        // Eğer 'etiketler' değeri yoksa, varsayılan olarak 0 değeri kullanılsın
        formikProps.values.etiketler === ""
          ? formikProps.setFieldValue("etiketler", 0)
          : formikProps.values.etiketler;
        console.log(formikProps.values.etiketler);
        return (
          <Select
            mode="tags"
            style={{ width: "100%" }}
            placeholder="Haber Etiketleri"
            onChange={(value) => {
              formikProps.setFieldValue("etiketler", value);
            }}
            options={options}
          />
        );
      },
    },
    {
      name: "video_url",
      label: "Video URL",
      type: "text",
      placeholder: "video url",
      validation: Yup.string().optional(),
    },
    {
      name: "sehir_key", // Benzersiz 'name' değeri
      label: "Sehir",
      type: "custom",
      placeholder: "Sehir",
      validation: Yup.boolean(),
      customRender(formikProps) {
        return (
          <Select
            style={{ width: "100%" }}
            onChange={(value) => {
              formikProps.setFieldValue("sehir_key", value);
              setSelectedSehirKey(parseInt(value));
            }}
            options={
              sehirler?.map((sehir) => {
                return { value: sehir.sehir_key, label: sehir.sehir_title };
              }) || []
            } // Eğer sehirler verisi yoksa boş bir array kullan
          />
        );
      },
    },
  ];

  const fetchData = async (id: number) => {
    try {
      const response = await getData({
        page: 1,
        size: 1,
        filters: filterString({ id: id }),
        total: 0,
      });
      if (!response.isOk) {
        throw new Error("Veri alınırken bir hata oluştu");
      }
      return response.items[0];
    } catch (error) {
      console.error("fetchData error:", error);
      throw error;
    }
  };

  const submitData = async (id: number | null, values: any) => {
    // Backend işlemleri burada yapılabilir
  };

  return (
    <>
      <CommonForm
        fields={fields}
        fetchData={type === "edit" ? fetchData : undefined}
        submitData={submitData}
        formTitle={`${
          type === "edit" ? "Sanatçı Bilgisi Güncelle" : "Yeni Sanatçı Oluştur"
        }`}
        navigateTo="/kullanici"
      />
    </>
  );
};

export default YazilarForm;

// try {
//   const response = await (id
//     ? updateData(Number(id), values)
//     : createData(values));
//   if (!response) {
//     throw new Error("Veri gönderilirken bir hata oluştu");
//   }
// } catch (error) {
//   console.error("submitData error:", error);
//   throw error;
// }
