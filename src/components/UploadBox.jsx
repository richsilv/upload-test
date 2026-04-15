import { useCallback } from "react";
import "./UploadBox.css";

const ACCEPTED_TYPES = ".pdf,.doc,.docx,.txt,.csv,.xls,.xlsx";

function UploadBox() {
  const successCount = 0; // CHANGE ME
  const failureCount = 0; // CHANGE ME

  const openUpload = useCallback(() => {
    // CHANGE ME
  }, []);

  const handleUpload = useCallback(async (event) => {
    const formData = new FormData();
    formData.append("file", "YOUR_FILE") // CHANGE ME
    fetch("/api/documents", {
      method: "PUT",                                                                                                                                            
      body: formData,                                         
    });
  }, []);

  return (
    <div className="upload-box">
      <div className="upload-dropzone"> {/* CHANGE ME */}
        <p className="upload-icon">&#128196;</p>
        <p className="upload-text">Click here to select documents</p>
        <p className="upload-hint">
          Accepted formats: PDF, DOC, DOCX, TXT, CSV, XLS, XLSX
        </p>
      </div>
      {/* https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file */}
      <input type="file" style={{display: "none"}} id="upload-input" onChange={() => {}} /> {/* CHANGE ME */}
      <div className="upload-stats">
        <span className="stat success">{successCount} uploaded</span>
        <span className="stat failure">{failureCount} failed</span>
      </div>
    </div>
  );
}

export default UploadBox;
