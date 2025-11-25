// import { useState, useMemo } from "react";
// import toast from "react-hot-toast";
// import { useFileContext } from "../context/FileContext";

// export default function PreviewPage() {
//   const { files, setFiles, productId } = useFileContext();
//   const [loading, setLoading] = useState(false);

//   // Correct remove
//   const removeFile = (actualIndex) => {
//     // alert("Are you sure you want to remove this file?");
//     setFiles((prev) => prev.filter((_, i) => i !== actualIndex));
//     toast.success("File removed");
//   };

//   // Convert files into image/video arrays with correct index
//   const { images, videos } = useMemo(() => {
//     const withIndex = files.map((f, realIndex) => ({ ...f, realIndex }));
//     return {
//       images: withIndex.filter((f) => f.type === "image"),
//       videos: withIndex.filter((f) => f.type === "video"),
//     };
//   }, [files]);

//   // Submit
//   const handleSubmit = async () => {
//     // alert("submit")
//     if (!productId) return toast.error("Product ID missing!");
//     if (files.length === 0) return toast.error("No files to upload");

//     setLoading(true);

//     const convertToBase64 = (f) =>
//       new Promise((resolve) => {
//         const reader = new FileReader();
//         reader.onloadend = () => resolve(reader.result.split(",")[1]);
//         reader.readAsDataURL(f.file);
//       });

//     const filesBase64 = await Promise.all(
//       files.map(async (f) => ({
//         type: f.type === "video" ? "video/mp4" : "image/jpeg",
//         base64: await convertToBase64(f),
//       }))
//     );

//     const body = { productId, files: filesBase64 };
//     const formData = new FormData();
//     formData.append("data", JSON.stringify(body));

//     try {
//       const res = await fetch(
//         "https://script.google.com/macros/s/AKfycbymHhoRmH-bc4uE0e4HNbmvwT8JSg3CRK-7KnMqNzIhN5eMlumWGHMkaM1QKXgYKfIu/exec",
//         { method: "POST", body: formData }
//       );

//       const result = await res.json();
//       setLoading(false);

//       if (result.status === "success") {
//         toast.success("Uploaded Successfully!");
//         setFiles([]);
//       } else {
//         toast.error("Upload failed");
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Upload error");
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Preview</h1>

//       {/* Images */}
//       <h2 className="text-xl font-semibold mb-2">Images</h2>
//       {images.length === 0 && <p className="text-gray-500">No images</p>}

//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//         {images.map((f, i) => (
//           <div key={i} className="relative rounded-xl overflow-hidden shadow">
//             <button
//               onClick={() => removeFile(f.realIndex)}
//               className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full"
//             >
//               ✕
//             </button>
//             <img src={f.url} className="w-full h-32 object-cover" />
//           </div>
//         ))}
//       </div>

//       {/* Videos */}
//       <h2 className="text-xl font-semibold mt-10 mb-2">Videos</h2>
//       {videos.length === 0 && <p className="text-gray-500">No videos</p>}

//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//         {videos.map((f, i) => (
//           <div
//             key={i}
//             className="relative rounded-xl overflow-hidden shadow bg-black"
//           >
//             <button
//               onClick={() => removeFile(f.realIndex)}
//               className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full z-20 flex items-center justify-center cursor-pointer"
//             >
//               ✕
//             </button>

//             <video src={f.url} controls className="w-full h-32 object-cover" />
//           </div>
//         ))}
//       </div>

//       {/* Submit */}
//       <button
//         onClick={handleSubmit}
//         disabled={loading}
//         className={`mt-10 w-40 flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-white shadow transition 
//           ${loading ? "bg-gray-500" : "bg-green-500 hover:bg-green-600"}`}
//       >
//         {loading ? "Uploading..." : "SUBMIT"}
//       </button>
//     </div>
//   );
// }

// import { useState, useMemo } from "react";
// import toast from "react-hot-toast";
// import { useFileContext } from "../context/FileContext";

// export default function PreviewPage() {
//   const { files, setFiles, productId } = useFileContext();
//   const [loading, setLoading] = useState(false);

//   const removeFile = (index) => {
//     setFiles(prev => prev.filter((_, i) => i !== index));
//     toast.success("File removed");
//   };

//   const { images, videos } = useMemo(() => {
//     const withIndex = files.map((f, realIndex) => ({ ...f, realIndex }));
//     return {
//       images: withIndex.filter(f => f.type === "image"),
//       videos: withIndex.filter(f => f.type === "video"),
//     };
//   }, [files]);

//   const handleSubmit = async () => {
//     if (!productId) return toast.error("Product ID missing!");
//     if (files.length === 0) return toast.error("No files to upload");

//     setLoading(true);

//     try {
//       const convertToBase64 = f =>
//         new Promise(resolve => {
//           const reader = new FileReader();
//           reader.onloadend = () => resolve(reader.result.split(",")[1]);
//           reader.readAsDataURL(f.file);
//         });

//       const filesBase64 = await Promise.all(
//         files.map(async f => ({
//           type: f.type === "video" ? "video/mp4" : "image/jpeg",
//           base64: await convertToBase64(f),
//         }))
//       );

//       const body = { productId, files: filesBase64 };
//       const formData = new FormData();
//       formData.append("data", JSON.stringify(body));

//       // 🚀 IMPORTANT: Do NOT set Content-Type when sending FormData
//       const res = await fetch(
//         "https://script.google.com/macros/s/AKfycbyJh8tnWdYnUX5H7rM_NNCbEf36bveqjVsMUxt5Kq-gq77s6W0JMIudOCqwI8Ev8QDZ/exec",
//         { method: "POST", body: formData }
//       );

//       const result = await res.json();
//       setLoading(false);

//       if (result.status === "success") {
//         toast.success("Uploaded Successfully!");
//         setFiles([]);
//         console.log("Uploaded URLs:", result.urls);
//       } else {
//         toast.error("Upload failed: " + result.message);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Upload error: " + err.message);
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Preview</h1>

//       {/* Images */}
//       <h2 className="text-xl font-semibold mb-2">Images</h2>
//       {images.length === 0 && <p className="text-gray-500">No images</p>}
//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//         {images.map(f => (
//           <div key={f.realIndex} className="relative rounded-xl overflow-hidden shadow">
//             <button
//               onClick={() => removeFile(f.realIndex)}
//               className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full z-20"
//             >
//               ✕
//             </button>
//             <img src={f.url} className="w-full h-32 object-cover" />
//           </div>
//         ))}
//       </div>

//       {/* Videos */}
//       <h2 className="text-xl font-semibold mt-10 mb-2">Videos</h2>
//       {videos.length === 0 && <p className="text-gray-500">No videos</p>}
//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//         {videos.map(f => (
//           <div key={f.realIndex} className="relative rounded-xl overflow-hidden shadow bg-black">
//             <button
//               onClick={() => removeFile(f.realIndex)}
//               className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full z-20"
//             >
//               ✕
//             </button>
//             <video src={f.url} controls className="w-full h-32 object-cover pointer-events-none z-0" />
//           </div>
//         ))}
//       </div>

//       {/* Submit */}
//       <button
//         onClick={handleSubmit}
//         disabled={loading}
//         className={`mt-10 w-40 flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-white shadow transition ${
//           loading ? "bg-gray-500" : "bg-green-500 hover:bg-green-600"
//         }`}
//       >
//         {loading ? "Uploading..." : "SUBMIT"}
//       </button>
//     </div>
//   );
// }

import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import { useFileContext } from "../Context/FileContext";

export default function PreviewPage() {
  const { files, setFiles, productId } = useFileContext();
  const [loading, setLoading] = useState(false);

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    toast.success("File removed");
  };

  const { images, videos } = useMemo(() => {
    const withIndex = files.map((f, realIndex) => ({ ...f, realIndex }));
    return {
      images: withIndex.filter(f => f.type === "image"),
      videos: withIndex.filter(f => f.type === "video"),
    };
  }, [files]);

  const handleSubmit = async () => {
    if (!productId) return toast.error("Product ID missing!");
    if (files.length === 0) return toast.error("No files to upload");

    setLoading(true);

    try {
      const convertToBase64 = f =>
        new Promise(resolve => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result.split(",")[1]);
          reader.readAsDataURL(f.file);
        });

      const filesBase64 = await Promise.all(
        files.map(async f => ({
          type: f.type === "video" ? "video/mp4" : "image/jpeg",
          base64: await convertToBase64(f),
        }))
      );

      const body = { productId, files: filesBase64 };
      const formData = new FormData();
      formData.append("data", JSON.stringify(body));

      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbzejy7mElvDwKJaWG_DU4dTmj37yNX8RcgTMrX9uIHJlISuN2fMiHOIr0-5zf3RzX8K/exec",
        { method: "POST", body: formData }
      );

      const result = await res.json();
      setLoading(false);

      if (result.status === "success") {
        toast.success("Uploaded Successfully!");
        setFiles([]);
        console.log("Uploaded URLs:", result.urls);
      } else {
        toast.error("Upload failed: " + result.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload error: " + err.message);
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Preview</h1>

      {/* Images */}
      <h2 className="text-xl font-semibold mb-2">Images</h2>
      {images.length === 0 && <p className="text-gray-500">No images</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {images.map(f => (
          <div key={f.realIndex} className="relative rounded-xl overflow-hidden shadow">
            <button
              onClick={() => removeFile(f.realIndex)}
              className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full z-20"
            >
              ✕
            </button>
            <img src={f.url} className="w-full h-32 object-cover" />
          </div>
        ))}
      </div>

      {/* Videos */}
      <h2 className="text-xl font-semibold mt-10 mb-2">Videos</h2>
      {videos.length === 0 && <p className="text-gray-500">No videos</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {videos.map(f => (
          <div key={f.realIndex} className="relative rounded-xl overflow-hidden shadow bg-black">
            <button
              onClick={() => removeFile(f.realIndex)}
              className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full z-20"
            >
              ✕
            </button>
            <video src={f.url} controls className="w-full h-32 object-cover pointer-events-none z-0" />
          </div>
        ))}
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`mt-10 w-40 flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-white shadow transition ${
          loading ? "bg-gray-500" : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {loading ? "Uploading..." : "SUBMIT"}
      </button>
    </div>
  );
}

