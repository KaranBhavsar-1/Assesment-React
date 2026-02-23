import { useLocation, useNavigate } from "react-router-dom";
import Photo from "./Photo";
function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  const rowData = location.state?.rowData || []; // Array of 6 items
  const index = location.state?.index || 0; // optional index display

  if (!rowData.length) {
    return <p className="text-center mt-4">No details to display</p>;
  }

  const handleCapture = () => {
    navigate("/photo", { state: { rowData, index } });
  };

    const handleLogout = () => {
    navigate("/");
  };

  return (
    <>

    <div className="p-6 max-w-md mx-auto bg-white shadow rounded-lg">
        <div className="flex justify-end mb-4">
             <button
            onClick={handleLogout}
            className="bg-red-500  text-white px-4 py-2 pt-2 rounded hover:bg-red-600 transition ml-auto" >Log Out</button></div>
      <h2 className="text-2xl font-bold mb-4">Details #{index + 1}</h2>
      <table className="w-full border border-gray-300 rounded-lg mb-4">
        <tbody>
          <tr>
            <td className="border px-4 py-2 font-bold">Name</td>
            <td className="border px-4 py-2">{rowData[0]}</td>
          </tr>
          <tr>
            <td className="border px-4 py-2 font-bold">Job Position</td>
            <td className="border px-4 py-2">{rowData[1]}</td>
          </tr>
          <tr>
            <td className="border px-4 py-2 font-bold">Location</td>
            <td className="border px-4 py-2">{rowData[2]}</td>
          </tr>
          <tr>
            <td className="border px-4 py-2 font-bold">Number</td>
            <td className="border px-4 py-2">{rowData[3]}</td>
          </tr>
          <tr>
            <td className="border px-4 py-2 font-bold">Date</td>
            <td className="border px-4 py-2">{rowData[4]}</td>
          </tr>
          <tr>
            <td className="border px-4 py-2 font-bold">Price</td>
            <td className="border px-4 py-2">{rowData[5]}</td>
          </tr>
        </tbody>
      </table>
      <button
        onClick={() => navigate(-1)} // goes back to the previous page (List)
        className="w-full mb-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-gray-500 transition"
      >
        Back
      </button>
      <button
        onClick={handleCapture}
        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Capture Photo
      </button>
    </div>
    </>
  );
}

export default Details;
