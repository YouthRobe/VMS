import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFileContext } from "../Context/FileContext";

export default function InputPage() {
  const nav = useNavigate();
  const { productId, setProductId } = useFileContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productId.trim()) return;
    nav("/upload"); 
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-5">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Enter Product / AED ID
      </h2>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white shadow-md rounded-xl p-6 flex flex-col items-center"
      >
        <input
          type="text"
          placeholder="Enter ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
          className="w-full p-3 border rounded-xl text-lg focus:outline-blue-500"
        />

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl text-lg active:scale-95 transition"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
