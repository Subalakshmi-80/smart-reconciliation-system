import { useEffect, useState } from "react";
import api from "../api";

export default function Reconciliation() {

const [records, setRecords] = useState([]);
const jobId = localStorage.getItem("jobId");
const user = JSON.parse(localStorage.getItem("user"));

useEffect(() => {
if (!jobId) return;


api.get(`/reconcile/${jobId}`)
  .then(res => setRecords(res.data))
  .catch(err => console.error(err));


}, [jobId]);

const handleEdit = async (recordId) => {


const newAmount = prompt("Enter new amount");

if (!newAmount) return;

try {

  await api.put(`/reconcile/edit/${recordId}`, {
    amount: Number(newAmount)
  });

 
  localStorage.setItem("selectedRecordId", recordId);

  alert("Record updated successfully");

 
  const res = await api.get(`/reconcile/${jobId}`);
  setRecords(res.data);

} catch (err) {
  console.error(err);
  alert("Update failed");
}


};

if (!jobId) {
return <div className="card">Upload a file first.</div>;
}

return (
<> <h2>Reconciliation</h2>


  <div className="card">
    <table>
      <thead>
        <tr>
          <th>Transaction ID</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {records.map(r => (
          <tr key={r._id}>
            <td>{r.uploadedRecordId?.transactionId}</td>
            <td>{r.status}</td>

            <td>
              {(user?.role === "Admin" || user?.role === "Analyst") && (
                <button
                  onClick={() =>
                    handleEdit(r.uploadedRecordId._id)
                  }
                >
                  Edit
                </button>
              )}
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  </div>
</>


);
}
