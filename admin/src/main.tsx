import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout.tsx";
import "./_metronic/assets/sass/style.react.scss";
import "./_metronic/assets/fonticon/fonticon.css";
import "./_metronic/assets/keenicons/duotone/style.css";
import "./_metronic/assets/keenicons/outline/style.css";
import "./_metronic/assets/keenicons/solid/style.css";
/**
 * TIP: Replace this style import with rtl styles to enable rtl mode
 *
 * import './_metronic/assets/css/style.rtl.css'
 **/
import "./_metronic/assets/sass/style.scss";

import "react-quill/dist/quill.snow.css";
import YazilarRoutes from "./pages/yazilar/Routes.tsx";

createRoot(document.getElementById("root")!).render(
  <Router>
    <Routes>
      {/* Ana layout */}
      <Route path="/" element={<Layout />}>
        <Route index element={<>Home Page</>} />
        {/* Yazı rotaları */}
        <Route path="yazilar/*" element={<YazilarRoutes />} />
      </Route>
    </Routes>
  </Router>
);
