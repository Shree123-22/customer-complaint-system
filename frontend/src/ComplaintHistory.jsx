import { useEffect, useState } from "react";
import axios from "axios";

export default function ComplaintHistory({ onBack }) {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/history");
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Complaint History
        </h1>

        <button
          onClick={onBack}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          ← Back
        </button>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>

              <th className="p-3">ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Batch</th>
              <th>Severity</th>
              <th>Source</th>

            </tr>

          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">{item.id}</td>

                <td>{item.customer_name}</td>

                <td>{item.product_name}</td>

                <td>{item.batch_number}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm
                    ${
                      item.severity === "Critical"
                        ? "bg-red-600"
                        : item.severity === "Major"
                        ? "bg-orange-500"
                        : "bg-green-600"
                    }`}
                  >
                    {item.severity}
                  </span>

                </td>

                <td>{item.complaint_source}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );

}