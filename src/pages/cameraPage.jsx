import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useFileContext } from "../Context/FileContext";

export default function CameraPage() {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const { setFiles } = useFileContext();
  const navigate = useNavigate();

  const [stream, setStream] = useState(null);
  const [facing, setFacing] = useState("environment");
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);

  const [inputValue, setInputValue] = useState("");

  async function startCamera(mode = facing) {
    try {
      if (stream) stream.getTracks().forEach((t) => t.stop());
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
        audio: false,
      });
      setStream(s);
      videoRef.current.srcObject = s;
    } catch {
      toast.error("Camera access denied!");
    }
  }

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);

      setFiles((prev) => [
        ...prev,
        { type: "image", file: blob, url, name: `Photo-${Date.now()}` },
      ]);

      toast.success("Photo captured!");
    }, "image/jpeg");
  };

  const internalStartRecording = () => {
    if (!stream) return toast.error("Camera not ready");

    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/mp4" });
      const url = URL.createObjectURL(blob);

      setFiles((prev) => [
        ...prev,
        { type: "video", file: blob, url, name: inputValue || "video" },
      ]);

      toast.success(`Video saved as "${inputValue}"`);
    };

    recorder.start();
    setRecording(true);
    setTimer(0);

    window.recordingInterval = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);
  };

  const internalStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      clearInterval(window.recordingInterval);
      setRecording(false);
    }
  };

  const handleInput = (val) => {
    setInputValue(val);

    if (!val.trim()) return;

    if (recording) {
      internalStopRecording();
      setTimeout(() => internalStartRecording(), 200);
    } else {
      internalStartRecording();
    }
  };

  const flipCamera = () => {
    const newMode = facing === "environment" ? "user" : "environment";
    setFacing(newMode);
    startCamera(newMode);
    toast("Camera flipped");
  };

  const handleDone = () => {
    if (recording) internalStopRecording();
    navigate("/preview");
  };

  return (
    <div className="p-5 flex flex-col items-center">

      <input
        type="text"
        className="border p-3 rounded-lg w-full max-w-sm mb-4"
        placeholder="Enter name — recording auto starts"
        value={inputValue}
        onChange={(e) => handleInput(e.target.value)}
      />

      <div className="w-full max-w-sm rounded-xl overflow-hidden border shadow">
        <video ref={videoRef} autoPlay playsInline className="w-full" />
      </div>

      {recording && (
        <div className="mt-2 text-red-500 font-bold text-lg">
          Recording: {Math.floor(timer / 60)}:
          {(timer % 60).toString().padStart(2, "0")}
        </div>
      )}

      <div className="flex gap-4 mt-6">
        <button
          onClick={capturePhoto}
          className="bg-blue-500 text-white px-5 py-3 rounded-full shadow-md"
        >
          Capture Photo
        </button>

        <button
          onClick={flipCamera}
          className="bg-yellow-500 text-white px-5 py-3 rounded-full shadow-md"
        >
          Flip Camera
        </button>
      </div>

      <button
        onClick={handleDone}
        className="bg-green-600 text-white px-6 py-3 rounded-full shadow-md mt-6"
      >
        Done
      </button>
    </div>
  );
}
