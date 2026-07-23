import { useRef, useState } from "react";
import axios from "axios";
import { FaPaperclip } from "react-icons/fa";
import { IoSend } from "react-icons/io5";

export default function App() {
  const fileInputRef = useRef(null);

  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePaperclipClick = () => {
    fileInputRef.current.click();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/upload",
        formData
      );

      console.log(response.data);
      setAiData(response.data);
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        AIVOA Complaint Management
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {/* LEFT PANEL */}

        <div className="col-span-2 bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-semibold mb-5">
            Log Customer Complaint
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <input
              placeholder="Complaint Source"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Customer Name"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Product Name"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Product Strength"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Batch Number"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Affected Quantity"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Manufacturing Date"
              className="border rounded-lg p-2"
            />

            <input
              placeholder="Expiry Date"
              className="border rounded-lg p-2"
            />

          </div>

          <div className="mt-5">

            <input
              placeholder="Complaint Category"
              className="border rounded-lg p-2 w-full mb-4"
            />

            <textarea
              rows="5"
              placeholder="Complaint Description"
              className="border rounded-lg p-2 w-full"
            />

          </div>

          <div className="mt-6 bg-blue-50 rounded-xl p-4">

            <h3 className="font-bold text-blue-700 mb-4">
              AI Risk Assessment
            </h3>

            <input
              placeholder="Severity"
              className="border rounded-lg p-2 w-full mb-3"
            />

            <input
              placeholder="Suggested Next Action"
              className="border rounded-lg p-2 w-full mb-3"
            />

            <textarea
              rows="3"
              placeholder="Initial Risk Assessment"
              className="border rounded-lg p-2 w-full"
            />

          </div>

          <button className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700">
            Commit to QMS Ledger
          </button>

        </div>

        {/* RIGHT PANEL */}

        <div className="bg-white rounded-xl shadow-lg flex flex-col">

          <div className="border-b p-4">

            <h2 className="font-bold text-lg">
              AIVOA Copilot
            </h2>

            <p className="text-sm text-gray-500">
              Upload complaint PDF for AI analysis
            </p>

          </div>

          <div className="flex-1 p-4 overflow-auto">

            <div className="bg-gray-100 rounded-lg p-3 mb-3">
              👋 Ready to process complaints.
            </div>

            {loading ? (
              <div className="bg-indigo-100 rounded-lg p-3">
                🤖 Reading complaint...
              </div>
            ) : aiData ? (
              <pre className="bg-green-50 rounded-lg p-3 text-xs overflow-auto">
                {JSON.stringify(aiData, null, 2)}
              </pre>
            ) : (
              <div className="bg-gray-100 rounded-lg p-3">
                AI response will appear here...
              </div>
            )}

          </div>

          {/* Bottom Chat */}

          <div className="border-t p-3 flex items-center gap-2">

            <button
              onClick={handlePaperclipClick}
              className="text-gray-600 hover:text-indigo-600"
            >
              <FaPaperclip size={18} />
            </button>

            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept=".pdf"
              onChange={handleFileUpload}
            />

            <input
              className="flex-1 border rounded-lg p-2"
              placeholder="Ask AI..."
            />

            <button className="bg-indigo-600 text-white p-2 rounded-lg">
              <IoSend size={18} />
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}