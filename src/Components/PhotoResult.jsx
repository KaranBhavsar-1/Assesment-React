import { useLocation, useNavigate } from "react-router-dom";

function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { imgData, rowData, index } = location.state || {};

  if (!imgData) {
    return <p className="text-center mt-4">No photo captured</p>;
  }
const handleLogout = () => {
    navigate("/");
  };
  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded-lg">
        <div className="flex justify-end mb-4">
             <button
            onClick={handleLogout}
            className="bg-red-500  text-white px-4 py-2 pt-2 rounded hover:bg-red-600 transition ml-auto" >Log Out</button></div>
      <h2 className="text-2xl font-bold mb-4">Photo Result #{index + 1}</h2>
      <img src={imgData} alt="Captured" className="w-full rounded-lg mb-4" />

      {rowData && (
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
      )}

      <button
        onClick={() => navigate(-1)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Back
      </button>
    </div>
  );
}

export default PhotoResult;