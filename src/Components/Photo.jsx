import { useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PhotoResult from "./PhotoResult";
function Photo() {
  const navigate = useNavigate();
  const location = useLocation();
  const rowData = location.state?.rowData || [];
  const index = location.state?.index || 0;

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Access camera
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Camera error:", err);
      });

    return () => {
      // Stop video stream on unmount
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imgData = canvas.toDataURL("image/png");

    navigate("/photo-result", { state: { imgData, rowData, index } });
  };
const handleLogout = () => {
    navigate("/");
  };
  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded-lg">
        <div className="flex justify-end mb-4">
             <button
            onClick={handleLogout}
            className="bg-red-500  text-white px-4 py-2 pt-2 rounded hover:bg-red-600 transition ml-auto" >Log Out</button></div>
      <h2 className="text-2xl font-bold mb-4">Capture Photo #{index + 1}</h2>
      <video ref={videoRef} autoPlay className="w-full rounded-lg mb-4" />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <button
        onClick={() => navigate(-1)} // goes back to the previous page
        className="w-full mb-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-gray-500 transition"
      >
        Back
      </button>
      <button
        onClick={handleCapture}
        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
      >
        Capture Photo
      </button>
    </div>
  );
}

export default Photo;
