import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFileContext } from "../Context/FileContext";
import toast from "react-hot-toast";

export default function UploadOrRecord() {
  const nav = useNavigate();
  const { files, setFiles } = useFileContext();   // <-- FIXED
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files);

    const mapped = uploadedFiles.map((file) => ({
      type: file.type.startsWith("video") ? "video" : "image",
      file,
      url: URL.createObjectURL(file),
    }));

    setFiles((prev) => [...prev, ...mapped]);

    toast.success("File uploaded!");
  };

  return (
    <div className="p-6 flex flex-col items-center">
      <h2 className="text-2xl font-semibold mb-4">Upload or Record</h2>

      {/* Upload Box */}
      <label className="w-full max-w-xs flex flex-col items-center justify-center
        border-2 border-dashed border-gray-400 rounded-xl p-6 cursor-pointer
        hover:border-blue-500 transition">
        
        <span className="text-gray-600 mb-2">Click to upload files</span>

        <input
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      <button
        onClick={() => nav("/camera")}
        className="mt-5 bg-blue-500 text-white px-6 py-3 rounded-full shadow hover:bg-blue-600 transition"
      >
        Open Camera / Record
      </button>

      <button
        onClick={() => {
          if (files.length === 0) return toast.error("Upload or record at least one file!");
          nav("/preview");
        }}
        className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-600 transition mt-10"
      >
        Done
      </button>
    </div>
  );
}
