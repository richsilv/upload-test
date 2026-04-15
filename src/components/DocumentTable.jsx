import { useEffect, useState } from "react";
import "./DocumentTable.css";

function DocumentTable() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    const fetchDocuments = () => {
      fetch("/api/documents")
        .then((res) => res.json())
        .then((data) => setDocuments(data))
        .catch(() => {});
    };

    fetchDocuments();
    const interval = setInterval(fetchDocuments, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="document-table">
      <h2>Uploaded Documents</h2>
      {documents.length === 0 ? (
        <p className="empty">No documents uploaded yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Filename</th>
              <th>Uploaded At</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc, i) => (
              <tr key={i}>
                <td>{doc.name}</td>
                <td>{new Date(doc.uploadedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DocumentTable;
