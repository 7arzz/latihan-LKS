import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
// Navbar
import Navbar from "./components/Navbar";

// Pages
import Home from "./page/Home";
import Login from "./page/login";
import Register from "./page/Register";
import Riwayat from "./page/Riwayat";
import Daftar from "./page/Daftar";
import Dokter from "./page/Dokter";
import Officer from "./page/Officer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/riwayat" element={<Riwayat />} />
        <Route path="/daftar" element={<Daftar />} />
        <Route path="/dokter" element={<Dokter />} />
        <Route path="/officer" element={<Officer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
