import React from "react";
import clsx from "clsx";
import { BiCategory } from "react-icons/bi";
import { FaList, FaUserGroup } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { PiAtomLight } from "react-icons/pi";
import { CiSettings } from "react-icons/ci";
import { IoDocumentTextOutline, IoShieldOutline } from "react-icons/io5";
type Props = {
  toggleBtnClass?: string;
  toggleBtnIconClass?: string;
  menuPlacement?: string;
  menuTrigger?: string;
};

function QuickNav({
  toggleBtnClass = "",
  toggleBtnIconClass = "fs-1",
  menuPlacement = "bottom-end",
  menuTrigger = "{default: 'click', lg: 'click'}",
}: Props) {
  return (
    <div>
      <a
        href="#"
        className={clsx("btn btn-icon ", toggleBtnClass)}
        data-kt-menu-trigger={menuTrigger}
        data-kt-menu-attach="parent"
        data-kt-menu-placement={menuPlacement}
      >
        <BiCategory className={clsx("theme-light-hide", toggleBtnIconClass)} />
      </a>
      <div
        className="menu menu-sub mt-5 menu-sub-dropdown menu-column menu-rounded menu-title-gray-700 menu-icon-muted menu-active-bg menu-state-primary fw-semibold py-4 fs-base "
        data-kt-menu="true"
        style={{
            maxWidth:"320px"
        }}
      >
        <div className="row">
          <Link
            to={"/job-seeker/user/list"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #8e2de2, #4a00e0)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <FaUserGroup color="#ffffff" size={24} />
            </div>
            <p className="text-dark">Kullanıcılar</p>
          </Link>
          <Link
            to={"/adverts/list"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #ff416c, #ff4b2b)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <PiAtomLight  color="#ffffff" size={24} />
            </div>
            <p className="text-dark">İlanlar</p>
          </Link>
          <Link
            to={"/company/list"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #56ab2f, #a8e063)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <IoShieldOutline  color="#ffffff" size={24} />
            </div>
            <p className="text-dark">İşveren</p>
          </Link>
          <Link
            to={"/"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #f7971e, #ffd200)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <FaList  color="#ffffff" size={24} />
            </div>
            <p className="text-dark">Log Kayıtları</p>
          </Link>
          <Link
            to={"/job-seeker/cv/list"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #56ccf2, #2f80ed)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <IoDocumentTextOutline color="#ffffff" size={24} />
            </div>
            <p className="text-dark">CV Listesi</p>
          </Link>
          <Link
            to={"/"}
            className="col-4 d-flex flex-column justify-content-center align-items-center w-fit"
          >
            <div
              style={{
                background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
                width: "45px",
                height: "45px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                borderRadius: "10px",
              }}
            >
              <CiSettings color="#ffffff" size={24} />
            </div>
            <p className="text-dark">Ayarlar</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuickNav;
