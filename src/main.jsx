import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App, { DepartmentPage, CanadaPage, EligibilityPage } from "./App.jsx";
import "./styles.css";

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/departements/:slug" element={<DepartmentPage />} />
        <Route path="/programme-canada" element={<CanadaPage />} />
        <Route path="/programme-canada/eligibilite" element={<EligibilityPage />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
