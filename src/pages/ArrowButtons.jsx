import { useNavigate } from "react-router-dom";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";

export default function ArrowButtons({ backTo, nextTo }) {
  const nav = useNavigate();

  return (
    <div className="w-full flex justify-between px-4 py-3 absolute top-0 left-0 z-50">
      {/* Back Arrow */}
      {backTo && (
        <button
          onClick={() => nav(backTo)}
          className="bg-gray-100 shadow-md p-2 rounded-full hover:bg-gray-200 transition"
        >
          <IoArrowBack size={22} />
        </button>
      )}

      {/* Spacer if only one button */}
      <div className="flex-1"></div>

      {/* Forward Arrow */}
      {nextTo && (
        <button
          onClick={() => nav(nextTo)}
          className="bg-gray-100 shadow-md p-2 rounded-full hover:bg-gray-200 transition"
        >
          <IoArrowForward size={22} />
        </button>
      )}
    </div>
  );
}
