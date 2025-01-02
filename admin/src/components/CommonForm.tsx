/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, FC, useEffect } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";
import { Loading } from "./Loading";

type FieldType =
  | "text"
  | "number"
  | "password"
  | "email"
  | "date"
  | "checkbox"
  | "custom"
  | "phone"
  | "file"
  | "datetime-local";

export interface FieldConfig {
  [x: string]: any;
  name: string;
  label: string;
  type: FieldType;
  placeholder: string;
  validation: Yup.AnySchema;
  className?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  customRender?: (formikProps: any) => JSX.Element; // Function to render custom fields
}

interface CommonFormProps {
  fields: FieldConfig[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fetchData?: (id: number) => Promise<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  submitData: (id: number | null, values: any) => Promise<void>;
  formTitle: string;
  navigateTo: string;
}

const CommonForm: FC<CommonFormProps> = ({
  fields,
  fetchData,
  submitData,
  formTitle,
  navigateTo,
}) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState();

  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {} as Record<string, any>);

  const validationSchema = Yup.object(
    fields.reduce((acc, field) => {
      acc[field.name] = field.validation;
      return acc;
    }, {} as Record<string, Yup.AnySchema>)
  );

  useEffect(() => {
    if (id && fetchData) {
      setLoading(true);
      fetchData(Number(id))
        .then((response) => {
          setResponseData(response);
          if (Array.isArray(response)) {
            const responseObject = response.reduce((acc, item) => {
              if (item.name) {
                acc[item.name] = item.value;
              }
              return acc;
            }, {} as Record<string, any>);
            formik.setValues(responseObject);
          } else {
            formik.setValues(response);
          }
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, fetchData]);

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await submitData(id ? Number(id) : null, values);
        Swal.fire({
          icon: "success",
          title: "Başarılı",
          text: `Kayıt başarıyla ${id ? "güncellendi" : "oluşturuldu"}`,
        });
        navigate(navigateTo);
      } catch (error: any) {
        Swal.fire({
          icon: "error",
          title: "Hata",
          text: error.response?.data?.error || "işlemde bir hata oluştu",
        });
      }
      setLoading(false);
    },
  });

  return (
    <div className="card mb-5 mb-xl-10">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h3 className="fw-bolder m-0">{formTitle}</h3>
        </div>
      </div>
      {loading && <Loading />}
      <div id="kt_account_profile_details" className="collapse show">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row gx-5 gy-5">
              {fields.map((field) => (
                <div className="col-lg-12 mb-6" key={field.name}>
                  <label className="col-form-label required fw-bold fs-6">
                    {field.label}
                  </label>
                  {field.type === "custom" && field.customRender ? (
                    field.customRender(formik)
                  ) : (
                    <input
                      type={field.type}
                      className={
                        field.className ||
                        "form-control form-control-lg form-control-solid mb-3 mb-lg-0"
                      }
                      placeholder={field.placeholder}
                      {...formik.getFieldProps(field.name)}
                    />
                  )}
                  {formik.touched[field.name] && formik.errors[field.name] && (
                    <div className="text-danger tw-py-3">
                      {String(formik.errors[field.name])}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="card-footer d-flex justify-content-end py-6 px-9">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {!loading && (id ? "Güncelle" : "Kaydet")}
              {loading && (
                <span
                  className="indicator-progress"
                  style={{ display: "block" }}
                >
                  {id ? "Güncelleniyor..." : "Kaydediliyor..."}{" "}
                  <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommonForm;
