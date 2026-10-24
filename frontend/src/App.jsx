import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import DocumentPage from "./pages/DocumentPage";
import DocumentWorkspacePage from "./pages/DocumentWorkspacePage";
import UploadPage from "./pages/UploadPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/documents" element={<DocumentPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/documents/:id" element={<DocumentWorkspacePage />} />
      </Routes>
    </BrowserRouter>
  );
}
