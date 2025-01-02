import * as Yup from "yup";
import CommonForm, { FieldConfig } from "../../components/CommonForm";
import { createData, getData, updateData } from "./components/_request";
import { getData as getDataSehirler } from "../sehirler/components/_request";
import { getData as getDataIlceler } from "../ilceler/components/_request";
import { Form } from "react-bootstrap";
import ReactQuill from "react-quill";
import { filterString } from "../../utils/filterParse";
import { Button, Select } from "antd";
import type { SelectProps } from "antd";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import ISehirler from "../../types/locations/sehirler.interface";
import IIlceler from "../../types/locations/ilceler.interface";
import IYazilar from "../../types/post/yazilar.interface";
import { deleteFiles, uploadFiles } from "../services/uploadFiles.service";
import moment from "moment";
import { getTextFromHtml } from "../../utils/converHTMLToText";
import { FaTrash } from "react-icons/fa";
import { useParams } from "react-router-dom";

const options: SelectProps["options"] = [];

const YazilarForm = ({ type }: { type: "edit" | "create" }) => {
  const { id } = useParams<{ id: string }>();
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
      size: 1000,
      filters: filterString({
        ilce_sehirkey: ilce_sehirkey,
      }),
      total: 0,
    });
    if (response.isOk) setIlceler(response.items);
  };

  useEffect(() => {
    handleSehirler(); // Şehirleri ilk başta alıyoruz
  }, []);

  useEffect(() => {
    if (selectedSehirKey) {
      handleIlceler(selectedSehirKey); // Seçilen şehir key'i ile ilçeleri alıyoruz
    }
  }, [selectedSehirKey]); // selectedSehirKey değiştiğinde çalışacak

  const fields: FieldConfig[] = [
    {
      name: "ana_dosya",
      label: "Ana Resim",
      type: "custom",
      placeholder: "Ana Resim",
      validation: Yup.mixed().required("Bu alan zorunludur"),
      customRender(formikProps) {
        const anaDosya = formikProps.values.ana_dosya;
        let parsedUrls = [];
        try {
          // Ensure there's a value before parsing
          if (anaDosya && anaDosya.trim() !== "") {
            parsedUrls = JSON.parse(anaDosya);
          }
        } catch (error) {
          console.error("Error parsing ana_dosya:", error);
        }
        return (
          <div className="tw-flex tw-flex-col tw-gap-2">
            {parsedUrls.length ? (
              <div className="tw-relative tw-w-fit">
                <Button
                  color="danger"
                  variant="link"
                  ghost
                  className="tw-absolute -tw-right-3 -tw-top-3 peer tw-aspect-square tw-w-auto tw-h-auto tw-bg-white tw-p-1.5 tw-rounded-full"
                  onClick={async () => {
                    const res = await deleteFiles(parsedUrls);
                    if (res.isOk) {
                      const updateRes = await updateData(parseInt(id || "0"), {
                        ...formikProps.values,
                        ana_dosya: "[]",
                      });
                      if (updateRes.isOk) window.location.reload();
                    }
                  }}
                >
                  <FaTrash />
                </Button>
                <img
                  src={`http://localhost:5001/api/upload/${parsedUrls}`}
                  alt="Ana Resim"
                  style={{ width: "100px", height: "100px", cursor: "pointer" }}
                  className="tw-border-4 peer-hover:tw-opacity-85"
                />
              </div>
            ) : (
              <input
                type="file"
                name="ana_dosya"
                className="form-control"
                id="ana_dosya"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const file = event.target.files?.[0]; // Dosya varsa al, yoksa undefined
                  if (file) {
                    formikProps.setFieldValue("ana_dosya", file); // Dosyayı formik'e set et
                  }
                  console.log("formikProps", formikProps.values);
                }}
              />
            )}
          </div>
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
            className="mb-10 tw-w-auto "
            placeholder="İçerik yazınız."
            style={{
              minHeight: "200px",
              height: "300px",
              overflowWrap: "unset",
            }}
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
      validation: Yup.array().required("Bu alan zorunludur"),
      customRender(formikProps) {
        // Formik formunu render et
        return (
          <Select
            mode="tags"
            style={{ width: "100%" }}
            placeholder="Haber Etiketleri"
            value={formikProps.values.etiketler || []} // Seçili değerleri burada gösteriyoruz
            onChange={(value) => {
              formikProps.setFieldValue("etiketler", value); // Değeri güncelle
            }}
            options={options} // Options değerini burada belirliyoruz
          />
        );
      },
    },
    {
      name: "videourl",
      label: "Video URL",
      type: "text",
      placeholder: "video url",
      validation: Yup.string().optional(),
    },
    {
      name: "sehir_key", // Benzersiz 'name' değeri
      label: "Şehir",
      type: "custom",
      placeholder: "Şehir",
      validation: Yup.number().required("Bu alan zorunludur"),
      customRender(formikProps) {
        return (
          <Select
            defaultValue={
              (formikProps.values.sehir_key &&
                sehirler &&
                sehirler[0].sehir_key) ||
              formikProps.values.sehir_key
            }
            style={{ width: "100%" }}
            onChange={(value) => {
              formikProps.setFieldValue("sehir_key", value); // Formik alanını güncelle
              setSelectedSehirKey(value); // Seçilen şehir key'i dışarıya da iletilebilir
            }}
            options={
              sehirler?.map((sehir) => ({
                value: sehir.sehir_key, // Seçeneklerin değerleri
                label: sehir.sehir_title, // Seçeneklerin etiketleri
              })) || [] // Eğer sehirler verisi yoksa boş bir array döndür
            }
          />
        );
      },
    },

    {
      name: "ilce_key", // Benzersiz 'name' değeri
      label: "İlçe",
      type: "custom",
      placeholder: "İlçe",
      validation: Yup.number().optional(),
      customRender(formikProps) {
        return (
          <Select
            defaultValue={ilceler && ilceler[0].ilce_key}
            value={formikProps.values.ilce_key || undefined}
            style={{ width: "100%" }}
            onChange={(value) => {
              formikProps.setFieldValue("ilce_key", value);
            }}
            options={
              ilceler?.map((ilce) => ({
                value: ilce.ilce_key,
                label: ilce.ilce_title,
              })) || []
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
    console.log("values", values);
    const formDataFiles = new FormData();
    const files = values.ana_dosya;
    formDataFiles.append("files", files);
    const image = await uploadFiles(formDataFiles);

    const path = `${
      sehirler?.find((s) => s.sehir_key == values.sehir_key)?.sehir_slug
    }/${
      ilceler && ilceler?.find((i) => i.ilce_key == values.ilce_key)?.ilce_slug
    }`;

    const postData: IYazilar = {
      ana_dosya: JSON.stringify(image), // Dosyaları JSON formatında gönderiyoruz
      icerik: values.icerik.toString(),
      baslik: values.baslik.toString(),
      slug: "0", // Slug düzgün bir şekilde işlenmiş mi?
      ozet: getTextFromHtml(values.icerik).split(" ").slice(0, 40).join(" "),
      yazar_id: 1, // Yazar id sabit olarak 1
      published: moment().utc().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]"), // ISO formatta tarih gönderiyoruz
      onecikar: values.onecikar, // Eğer tarih varsa, `onecikar` 1 olur
      path: path, // Konumları JSON formatında gönderiyoruz
      etiketler: JSON.stringify(values.etiketler), // Etiketler sabit, JSON formatında gönderiliyor
      kategori:
        values.videourl && values.videourl.toString().length > 0 ? 1 : 0, // Video URL'sine bağlı kategori ayarı
      videourl: values.videourl.toString() || "0", // Eğer video yoksa "0" gönderiliyor
      ulke_id: 223,
      sehir_key: values.sehir_key || 0,
      ilce_key: values.ilceler || 0,
      mahalle_key: 0,
      sokak_cadde_id: 0,
    };

    id ? updateData(Number(id), postData) : createData(postData);
  };

  return (
    <>
      <CommonForm
        fields={fields}
        fetchData={type === "edit" ? fetchData : undefined}
        submitData={submitData}
        formTitle={`${
          type === "edit" ? "Yazı Bilgisi Güncelle" : "Yeni Yazı Oluştur"
        }`}
        navigateTo="/yazilar"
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
