import { useNavigate } from "react-router-dom";

export default function StartPage() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-5">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Welcome
      </h1>

      <button
        onClick={() => nav("/input")}
        className="bg-blue-600 text-white text-lg px-10 py-3 rounded-xl shadow-md active:scale-95 transition-all"
      >
        Start
      </button>
    </div>
  );
}
