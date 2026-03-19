import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/style.css"

import HomePage from "./pages/HomePage";
import BakverkPage from "./pages/BakverkPage";
import BrodPage from "./pages/Brod";
import CookiesPage from "./pages/CookiesPage";
import MatochBaktipsPage from "./pages/MatOchBakTips";
import OmOssPage from "./pages/OmOss";
import MatbloggPage from "./pages/Matblogg";
import MatratterPage from "./pages/Matratter";
import SasongPage from "./pages/Sasong";
import TemaPage from "./pages/Tema";
import VeckomenyPage from "./pages/Veckomeny";
import ViktochHalsaPage from "./pages/ViktOchHalsa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bakverk" element={<BakverkPage />} />
        <Route path="/brod" element={<BrodPage />} />
        <Route path="/cookies" element={<CookiesPage />} />
        <Route path="/matochbaktips" element={<MatochBaktipsPage />} />
        <Route path="/om-oss" element={<OmOssPage />} />
        <Route path="/matblogg" element={<MatbloggPage />} />
        <Route path="/matratter" element={<MatratterPage />} />
        <Route path="/sasong" element={<SasongPage />} />
        <Route path="/tema" element={<TemaPage />} />
        <Route path="/veckomeny" element={<VeckomenyPage />} />
        <Route path="/viktochhalsa" element={<ViktochHalsaPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;