import { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Upload() {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [userRole, setUserRole] = useState("");
  const [files, setFiles] = useState([]);   
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setUserRole(user?.role || "Viewer");

    loadFiles();  
  }, []);

  
  const loadFiles = async () => {
    try {
      const res = await api.get("/upload/my-files");
      setFiles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = async (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);

    const formData = new FormData();
    formData.append("file", selected);

    const res = await api.post("/upload/preview", formData);
    setPreview(res.data);
  };

  const handleSubmit = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const mapping = {
      transactionId: "transactionId",
      amount: "amount",
      referenceNumber: "referenceNumber",
      date: "date"
    };

    formData.append("mapping", JSON.stringify(mapping));

    const res = await api.post("/upload", formData);

    alert("Upload successful");

    localStorage.setItem("jobId", res.data.jobId);

    setFile(null);
    setPreview([]);

    loadFiles(); 
  };

  const openDashboard = (jobId) => {
    localStorage.setItem("jobId", jobId);
    navigate("/dashboard");
  };

  const canUpload = ["Admin", "Analyst"].includes(userRole);

  return (
    <>
      <h2>Upload Records</h2>

      {/* Upload Section */}
      {canUpload && (
        <div className="card">
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={handleFileChange}
          />

          {preview.length > 0 && (
            <button onClick={handleSubmit}>
              Submit
            </button>
          )}
        </div>
      )}

      {/* Preview */}
      {preview.length > 0 && (
        <div className="card">
          <h3>Preview</h3>

          <table>
            <thead>
              <tr>
                {Object.keys(preview[0]).map(key => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {preview.slice(0, 10).map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((val, j) => (
                    <td key={j}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Uploaded Files List */}
      <div className="card">
        <h3>Your Uploaded Files</h3>

        {files.length === 0 ? (
          <p>No files uploaded yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>File Name</th>
                <th>Total Records</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {files.map(f => (
                <tr key={f._id}>
                  <td>{f.fileName}</td>
                  <td>{f.totalRecords}</td>
                  <td>{f.status}</td>

                  <td>
                    <button
                      onClick={() => openDashboard(f._id)}
                    >
                      View Dashboard
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </>
  );
}