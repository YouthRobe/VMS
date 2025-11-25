import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import StartPage from "./pages/startPage";
import InputPage from "./pages/inputPage";
import UploadOrRecord from "./pages/uploadOrRecord";
import CameraPage from "./pages/cameraPage";
import PreviewPage from "./pages/previewPage";
import { useState } from "react";

export default function App() {
  const [productId, setProductId] = useState("");
  const [files, setFiles] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar /> {/* Navbar added */}

      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route
          path="/input"
          element={<InputPage productId={productId} setProductId={setProductId} />}
        />
        <Route
          path="/upload"
          element={<UploadOrRecord files={files} setFiles={setFiles} />}
        />
        <Route
          path="/camera"
          element={<CameraPage files={files} setFiles={setFiles} />}
        />
        <Route
          path="/preview"
          element={<PreviewPage productId={productId} files={files} setFiles={setFiles} />}
        />
      </Routes>
    </div>
  );
}
