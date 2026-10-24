import Layout from "../components/Layout";
import PdfUpload from "../components/PdfUpload";

export default function UploadPage() {
  return (
    <Layout>
      <div className="upload-page">
        <h1>Upload PDF</h1>
        <PdfUpload />
      </div>
    </Layout>
  );
}
