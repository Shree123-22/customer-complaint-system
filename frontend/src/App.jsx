import { useState, useRef } from "react";
import axios from "axios";
import { FaPaperclip } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import ComplaintHistory from "./ComplaintHistory";

const COMPLAINT_SOURCE = {
  PDF: "PDF Upload",
  MANUAL: "Manual Entry",
  EMAIL: "Email",
  WHATSAPP: "WhatsApp",
  PORTAL: "Customer Portal"
};

export default function App() {

  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [chatMessages, setChatMessages] = useState([
    {
      sender: "ai",
      text: "👋 Ready to process customer complaints."
    }
  ]);

  const [formData, setFormData] = useState({
    complaint_source: "",
    customer_name: "",
    product_name: "",
    strength: "",
    batch_number: "",
    affected_quantity: "",
    manufacturing_date: "",
    expiry_date: "",
    complaint_category: "",
    complaint_description: "",
    severity: "",
    suggested_action: "",
    risk_assessment: ""
  });
  const [showHistory, setShowHistory] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const updateComplaintSource = (source) => {
    setFormData((prev) => ({
        ...prev,
        complaint_source: source,
    }));
  };

  const handlePaperclipClick = () => {
    fileInputRef.current.click();
  };

  const handleFileUpload = async (event) => {

    const file = event.target.files[0];

    if (!file) return;
    updateComplaintSource(COMPLAINT_SOURCE.PDF);

    const data = new FormData();

    data.append("file", file);

    setLoading(true);

    setChatMessages(prev => [
      ...prev,
      {
        sender: "user",
        text: `📎 Uploaded: ${file.name}`
      }
    ]);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/upload",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      const ai = response.data;
      console.log("AI Response:", ai);

      setFormData({
        complaint_source: COMPLAINT_SOURCE.PDF,
        customer_name: ai.customer_name || "",
        product_name: ai.product_name || "",
        strength: ai.strength || "",
        batch_number: ai.batch_number || "",
        affected_quantity: ai.affected_quantity || "",
        manufacturing_date: ai.manufacturing_date || "",
        expiry_date: ai.expiry_date || "",
        complaint_category: ai.complaint_category || "",
        complaint_description: ai.complaint_description || "",
        severity: ai.severity || "",
        suggested_action: ai.suggested_action || "",
        risk_assessment: ai.risk_assessment || ""
      });

      setChatMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "✅ Complaint extracted successfully. Form has been populated."
        }
      ]);

    } catch (err) {

      console.error(err);

      setChatMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Upload failed."
        }
      ]);

    } finally {

      setLoading(false);

    }

  };
  const handleSave = async () => {

  try {

    const response = await axios.post(
      "http://127.0.0.1:8000/save",
      formData
    );

    alert(`✅ Complaint saved successfully!\nComplaint ID: ${response.data.id}`);

  } catch (error) {

    console.error(error);

    alert("❌ Failed to save complaint.");

  }

};
  const handleSend = async () => {

  if (!message.trim()) return;

  updateComplaintSource(COMPLAINT_SOURCE.MANUAL);

  setLoading(true);

  setChatMessages(prev => [
    ...prev,
    {
      sender: "user",
      text: message
    }
  ]);

  try {

    const response = await axios.post(
      "http://127.0.0.1:8000/chat",
      {
        message: message
      }
    );

    const ai = response.data;

    console.log(ai);

    setFormData({
      complaint_source: COMPLAINT_SOURCE.MANUAL,
      customer_name: ai.customer_name || "",
      product_name: ai.product_name || "",
      strength: ai.strength || "",
      batch_number: ai.batch_number || "",
      affected_quantity: ai.affected_quantity || "",
      manufacturing_date: ai.manufacturing_date || "",
      expiry_date: ai.expiry_date || "",
      complaint_category: ai.complaint_category || "",
      complaint_description: ai.complaint_description || "",
      severity: ai.severity || "",
      suggested_action: ai.suggested_action || "",
      risk_assessment: ai.risk_assessment || ""
    });

    setChatMessages(prev => [
      ...prev,
      {
        sender: "ai",
        text: "✅ Complaint processed successfully."
      }
    ]);

    setMessage("");

  } catch (err) {

    console.error(err);

    setChatMessages(prev => [
      ...prev,
      {
        sender: "ai",
        text: "❌ Failed to process complaint."
      }
    ]);

  } finally {

    setLoading(false);

  }

};
if (showHistory) {
  return (
    <ComplaintHistory
      onBack={() => setShowHistory(false)}
    />
  );
}
  return (
  <div className="min-h-screen bg-slate-100 p-6">

    <h1 className="text-3xl font-bold mb-6">
      AIVOA Complaint Management
    </h1>

    <div className="mb-5">

      <button
        onClick={() => setShowHistory(true)}
        className="bg-green-300 text-black px-5 py-2 rounded-lg hover:bg-green-400 font-semifold"
      >
        📋 Complaint History
      </button>

    </div>

    <div className="grid grid-cols-3 gap-6">

      {/* LEFT PANEL */}

      <div className="col-span-2 bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-xl font-semibold mb-5">
          Log Customer Complaint
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            name="complaint_source"
            value={formData.complaint_source}
            readOnly
            placeholder="Complaint Source"
            className="border rounded-lg p-2 bg-gray-100"
          />

          <input
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            placeholder="Customer Name"
            className="border rounded-lg p-2"
          />

          <input
            name="product_name"
            value={formData.product_name}
            onChange={handleChange}
            placeholder="Product Name"
            className="border rounded-lg p-2"
          />

          <input
            name="strength"
            value={formData.strength}
            onChange={handleChange}
            placeholder="Strength"
            className="border rounded-lg p-2"
          />

          <input
            name="batch_number"
            value={formData.batch_number}
            onChange={handleChange}
            placeholder="Batch Number"
            className="border rounded-lg p-2"
          />

          <input
            name="affected_quantity"
            value={formData.affected_quantity}
            onChange={handleChange}
            placeholder="Affected Quantity"
            className="border rounded-lg p-2"
          />

          <input
            name="manufacturing_date"
            value={formData.manufacturing_date}
            onChange={handleChange}
            placeholder="Manufacturing Date"
            className="border rounded-lg p-2"
          />

          <input
            name="expiry_date"
            value={formData.expiry_date}
            onChange={handleChange}
            placeholder="Expiry Date"
            className="border rounded-lg p-2"
          />

        </div>

        <div className="mt-5">

          <input
            name="complaint_category"
            value={formData.complaint_category}
            onChange={handleChange}
            placeholder="Complaint Category"
            className="border rounded-lg p-2 w-full mb-4"
          />

          <textarea
            rows="5"
            name="complaint_description"
            value={formData.complaint_description}
            onChange={handleChange}
            placeholder="Complaint Description"
            className="border rounded-lg p-2 w-full"
          />

        </div>

        <div className="mt-6 bg-blue-50 rounded-xl p-4">

          <h3 className="font-bold text-blue-700 mb-4">
            AI Risk Assessment
          </h3>

          <input
            name="severity"
            value={formData.severity}
            onChange={handleChange}
            placeholder="Severity"
            className="border rounded-lg p-2 w-full mb-3"
          />

          <input
            name="suggested_action"
            value={formData.suggested_action}
            onChange={handleChange}
            placeholder="Suggested Action"
            className="border rounded-lg p-2 w-full mb-3"
          />

          <textarea
            rows="3"
            name="risk_assessment"
            value={formData.risk_assessment}
            onChange={handleChange}
            placeholder="Risk Assessment"
            className="border rounded-lg p-2 w-full"
          />

        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700"
        >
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
            Upload a complaint PDF or chat with AI
          </p>

        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">

          {chatMessages.map((msg, index) => (

            <div
              key={index}
              className={`p-3 rounded-xl max-w-[90%]
              ${
                msg.sender === "user"
                  ? "bg-indigo-600 text-white ml-auto"
                  : "bg-gray-100 text-black"
              }`}
            >
              {msg.text}
            </div>

          ))}

          {loading && (

            <div className="bg-yellow-100 p-3 rounded-xl">
              🤖 Reading PDF and extracting complaint...
            </div>

          )}

        </div>

        <div className="border-t p-3 flex items-center gap-2">

          <button
            onClick={handlePaperclipClick}
            className="text-gray-600 hover:text-indigo-600"
          >
            <FaPaperclip size={18} />
          </button>

          <input
            type="file"
            hidden
            ref={fileInputRef}
            accept=".pdf"
            onChange={handleFileUpload}
          />

          <input
            className="flex-1 border rounded-lg p-2"
            placeholder="Type complaint..."
            value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
/>

          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700"
          >
            <IoSend size={18} />
          </button>

        </div>

      </div>

    </div>

  </div>

);

}