import React from "react";
import { Routes, Route } from "react-router-dom";
import YazilarList from "./List";
import YazilarForm from "./Form";

const YazilarRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Yazı listesi */}
      <Route index element={<YazilarList />} />
      {/* Yazı düzenleme */}
      <Route path="edit/:id" element={<YazilarForm type="edit" />} />

      {/* Yeni yazı oluşturma */}
      <Route path="create" element={<YazilarForm type="create" />} />
    </Routes>
  );
};

export default YazilarRoutes;
