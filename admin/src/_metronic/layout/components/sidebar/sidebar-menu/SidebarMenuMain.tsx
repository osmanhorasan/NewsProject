// import { useIntl } from 'react-intl'
// import { KTIcon } from "../../../../helpers";
import { SidebarMenuItemWithSub } from "./SidebarMenuItemWithSub";
import { SidebarMenuItem } from "./SidebarMenuItem";

const SidebarMenuMain = () => {
  // const intl = useIntl()

  return (
    <>
      <div className="menu-item">
        <div className="menu-content pt-8 pb-2">
          <span className="menu-section text-muted text-uppercase fs-8 ls-1">
            İSBUL
          </span>
        </div>
      </div>
      <SidebarMenuItem
        to="/dashboard"
        icon="abstract-28"
        title="Anasayfa"
        fontIcon="bi-layers"
      />
      <SidebarMenuItemWithSub
        to="/adverts"
        title="İlanlar"
        fontIcon="bi-chat-left"
        icon="message-text-2"
      >
        <SidebarMenuItem
          to="/adverts/list"
          title="İlan Listesi"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/adverts/complaints"
          title="İlan Şikayetleri"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/company"
        title="İşverenler"
        fontIcon="bi-chat-left"
        icon="message-text-2"
      >
        <SidebarMenuItem
          to="/company/list"
          title="İşveren Listesi"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/company/complaints"
          title="İşveren Şikayetleri"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/company/logs"
          title="İşveren Giriş Kayıtları"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/company/payments"
          title="Ödemeler & Onaylar"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/job-seeker"
        title="İş Arayanlar"
        fontIcon="bi-chat-left"
        icon="message-text-2"
      >
        <SidebarMenuItem
          to="/job-seeker/user/list"
          title="İş Arayan Listesi"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/job-seeker/cv/list"
          title="İş Arayan CV Listesi"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/forms"
        title="Formlar"
        fontIcon="bi-chat-left"
        icon="message-text-2"
      >
        <SidebarMenuItem
          to="/forms/messages"
          title="Mesajlar"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/reports"
        title="Raporlar"
        fontIcon="bi-chat-left"
        icon="bi bi-clipboard-data"
      >
        <SidebarMenuItem
          to="/reports/user"
          title="Kullanıcı İstatistikleri"
          hasBullet={true}
        />

        <SidebarMenuItem
          to="/reports/company"
          title="Firma İstatistikleri"
          hasBullet={true}
        />

        <SidebarMenuItem
          to="/reports/advert"
          title="İlan İstatistikleri"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/definitions"
        title="Tanımlamalar"
        fontIcon="bi-chat-left"
        icon="briefcase"
      >
        <SidebarMenuItem
          to="/definitions/sections/list"
          title="Bölümler"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/education-level/list"
          title="Eğitim Seviyeleri"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/working-type/list"
          title="Çalışma Türleri"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/working-location/list"
          title="Çalışma Yerleri"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/university-branch/list"
          title="Üniversite Branşları"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/university/list"
          title="Üniversiteler"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/sector/list"
          title="Sektörler"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/salary-expectation/list"
          title="Maaş Beklentileri"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/position/list"
          title="Pozisyonlar"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/position-dictionary/list"
          title="Pozisyonlar Sözlüğü"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/leaving-reason/list"
          title="Ayrılma Sebepleri"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/high-school-type/list"
          title="Lise Türleri"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/high-school-branch/list"
          title="Lise Branşları"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/experience-level/list"
          title="Deneyim Seviyeleri"
          hasBullet={true}
        />{" "}
        <SidebarMenuItem
          to="/definitions/certificate-work-area/list"
          title="Sertifika Çalışma Alanı"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/foreign-language/list"
          title="Yabancı Diller"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/disability-type/list"
          title="Engellilik Türleri"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/definitions/driving-licence/list"
          title="Sürücü Lisansları"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub>

      <SidebarMenuItemWithSub
        to="/settings"
        title="Ayarlar"
        fontIcon="bi-chat-left"
        icon="gear"
      >
        <SidebarMenuItem
          to="/settings/url-redirect"
          title="Url Yönlendirme"
          hasBullet={true}
        />

        <SidebarMenuItem to="/settings/change-log" title="Yenilikler" hasBullet={true} />

        <SidebarMenuItem to="/settings/black-list" title="Engellenmiş Kayıtlar" hasBullet={true} />

        <SidebarMenuItem
          to="/settings/agreement"
          title="Sözleşmeler"
          hasBullet={true}
        />

        <SidebarMenuItem to="/settings/sss" title="S.S.S" hasBullet={true} />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem
          to="/settings/users/list"
          title="Kullanıcı Ayarları"
          hasBullet={true}
        />

        <SidebarMenuItem
          to="/settings/packages"
          title="Paket Ayarları"
          hasBullet={true}
        />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem to="" title="Kupon Kodları" hasBullet={true} />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem to="/settings/country" title="Ülkeler" hasBullet={true} />

        <SidebarMenuItem to="/settings/city" title="Şehirler" hasBullet={true} />

        <SidebarMenuItem to="/settings/district" title="İlçeler" hasBullet={true} />

        <SidebarMenuItem to="/settings/neighbourhood" title="Semtler" hasBullet={true} />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem to="/settings/log" title="Log Kayıtları" hasBullet={true} />

        <SidebarMenuItem to="/settings/e-posta-log" title="E-posta Logları" hasBullet={true} />

        <SidebarMenuItem to="/settings/sms-log" title="Sms Logları" hasBullet={true} />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem to="/settings/blog" title="Blog" hasBullet={true} />

        <span className="border-top border-top-1 border-gray-700"></span>

        <SidebarMenuItem to="/settings/site-setting/1" title="Site Ayarları" hasBullet={true} />

        <SidebarMenuItem to="/settings/contact/1" title="İletişim Ayarları" hasBullet={true} />
      </SidebarMenuItemWithSub>

      {/* METRONİC ROUTES */}

      {/* <div className="menu-item">
        <div className="menu-content pt-8 pb-2">
          <span className="menu-section text-muted text-uppercase fs-8 ls-1">
            Crafted
          </span>
        </div>
      </div> */}
      {/* <SidebarMenuItemWithSub
        to="/crafted/pages"
        title="Pages"
        fontIcon="bi-archive"
        icon="element-plus"
      >
        <SidebarMenuItemWithSub
          to="/crafted/pages/profile"
          title="Profile"
          hasBullet={true}
        >
          <SidebarMenuItem
            to="/crafted/pages/profile/overview"
            title="Overview"
            hasBullet={true}
          />
          <SidebarMenuItem
            to="/crafted/pages/profile/projects"
            title="Projects"
            hasBullet={true}
          />
          <SidebarMenuItem
            to="/crafted/pages/profile/campaigns"
            title="Campaigns"
            hasBullet={true}
          />
          <SidebarMenuItem
            to="/crafted/pages/profile/documents"
            title="Documents"
            hasBullet={true}
          />
          <SidebarMenuItem
            to="/crafted/pages/profile/connections"
            title="Connections"
            hasBullet={true}
          />
        </SidebarMenuItemWithSub>

        <SidebarMenuItemWithSub
          to="/crafted/pages/wizards"
          title="Wizards"
          hasBullet={true}
        >
          <SidebarMenuItem
            to="/crafted/pages/wizards/horizontal"
            title="Horizontal"
            hasBullet={true}
          />
          <SidebarMenuItem
            to="/crafted/pages/wizards/vertical"
            title="Vertical"
            hasBullet={true}
          />
        </SidebarMenuItemWithSub>
      </SidebarMenuItemWithSub> */}

      {/* <SidebarMenuItemWithSub
        to="/crafted/accounts"
        title="Accounts"
        icon="profile-circle"
        fontIcon="bi-person"
      >
        <SidebarMenuItem
          to="/crafted/account/overview"
          title="Overview"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/account/settings"
          title="Settings"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub> */}

      {/* <SidebarMenuItemWithSub
        to="/error"
        title="Errors"
        fontIcon="bi-sticky"
        icon="cross-circle"
      >
        <SidebarMenuItem to="/error/404" title="Error 404" hasBullet={true} />
        <SidebarMenuItem to="/error/500" title="Error 500" hasBullet={true} />
      </SidebarMenuItemWithSub> */}

      {/* <SidebarMenuItemWithSub
        to="/crafted/widgets"
        title="Widgets"
        icon="element-7"
        fontIcon="bi-layers"
      >
        <SidebarMenuItem
          to="/crafted/widgets/lists"
          title="Lists"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/widgets/statistics"
          title="Statistics"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/widgets/charts"
          title="Charts"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/widgets/mixed"
          title="Mixed"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/widgets/tables"
          title="Tables"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/crafted/widgets/feeds"
          title="Feeds"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub> */}

      {/* <div className="menu-item">
        <div className="menu-content pt-8 pb-2">
          <span className="menu-section text-muted text-uppercase fs-8 ls-1">
            Apps
          </span>
        </div>
      </div> */}

      {/* <SidebarMenuItemWithSub
        to="/apps/chat"
        title="Chat"
        fontIcon="bi-chat-left"
        icon="message-text-2"
      >
        <SidebarMenuItem
          to="/apps/chat/private-chat"
          title="Private Chat"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/apps/chat/group-chat"
          title="Group Chart"
          hasBullet={true}
        />
        <SidebarMenuItem
          to="/apps/chat/drawer-chat"
          title="Drawer Chart"
          hasBullet={true}
        />
      </SidebarMenuItemWithSub> */}

      {/* <SidebarMenuItem
        to="/apps/user-management/users"
        icon="abstract-28"
        title="User management"
        fontIcon="bi-layers"
      /> */}

      {/* <div className="menu-item">
        <a
          target="_blank"
          className="menu-link"
          href={import.meta.env.VITE_APP_PREVIEW_DOCS_URL + "/changelog"}
        >
          <span className="menu-icon">
            <KTIcon iconName="code" className="fs-2" />
          </span>
          <span className="menu-title">
            Changelog {import.meta.env.VITE_APP_VERSION}
          </span>
        </a>
      </div> */}

      {/* <div className="menu-item">
        <a
          target="_blank"
          className="menu-link"
          href={import.meta.env.VITE_APP_PREVIEW_DOCS_URL + "/changelog"}
        >
          <span className="menu-icon">
            <KTIcon iconName="code" className="fs-2" />
          </span>
          <span className="menu-title">
            Changelog {import.meta.env.VITE_APP_VERSION}
          </span>
        </a>
      </div> */}
    </>
  );
};

export { SidebarMenuMain };
