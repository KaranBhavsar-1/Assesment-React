import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Card from "./Card";

function List() {
  const navigate = useNavigate();
  const location = useLocation();
  const rawData = location.state?.data || [];

  const [seeAll, setSeeAll] = useState(true);
  const [sortField, setSortField] = useState("date"); // "date" or "price"
  const [sortOrder, setSortOrder] = useState("asc");
  const [data, setData] = useState(
    rawData.map((item, index) => ({
      row: item, // Preserve original array of data
      originalIndex: index // Add original index here
    }))
  );

  const parseDate = (str) => {
    const [year, month, day] = str.split("/").map(Number);
    return new Date(year, month - 1, day);
  };

  const parsePrice = (str) => parseFloat(str.replace(/[$,]/g, "")) || 0;

  const handleSort = () => {
    const sorted = [...data].sort((a, b) => {
      let valA, valB;
      if (sortField === "date") {
        valA = parseDate(a.row[4]);
        valB = parseDate(b.row[4]);
      } else {
        valA = parsePrice(a.row[5]);
        valB = parsePrice(b.row[5]);
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    setData(sorted); // Now data holds sorted data with originalIndex
  };

  const handleReset = () => {
    setData(
      rawData.map((item, index) => ({
        row: item, // Preserve original array of data
        originalIndex: index // Add original index here
      }))
    );
    setSortField("date");
    setSortOrder("asc");
  };

  const handleLogout = () => {
    // Optionally clear session or auth state if needed
    // localStorage.removeItem('authToken');
    // sessionStorage.clear();

    // Navigate to the login page
    navigate("/");
  };

  if (!data.length) return <p className="text-center mt-4">No data to display</p>;

  return (
    <div className="p-4">
      {/* Header and controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h2 className="text-2xl font-bold">{seeAll ? "Data Table" : "Data List"}</h2>

        <div className="flex flex-wrap gap-2 items-center">
          <label>
            Sort by:{" "}
            <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="border px-2 py-1 rounded">
              <option value="date">Date</option>
              <option value="price">Price</option>
            </select>
          </label>

          <label>
            Order:{" "}
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="border px-2 py-1 rounded">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>

          <button
            onClick={handleSort}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
          >
            Sort
          </button>

          <button
            onClick={handleReset}
            className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 transition"
          >
            Reset
          </button>

          <label className="flex items-center cursor-pointer ml-4">
            <span className="mr-2 text-sm">{seeAll ? "See data in list format" : "See data in table format"}</span>
            <input type="checkbox" checked={seeAll} onChange={() => setSeeAll(!seeAll)} className="toggle-checkbox hidden" />
            <span className="toggle-slider w-12 h-6 bg-gray-300 rounded-full relative transition-colors duration-200">
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-200 ${seeAll ? "translate-x-6" : "translate-x-0"}`} />
            </span>
          </label>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Display data */}
      {seeAll ? (
        <div className="flex flex-wrap -m-2">
          {data.map((item, index) => (
            <div key={index} className="w-1/6 p-2 cursor-pointer" onClick={() => navigate("/details", { state: { rowData: item.row, index } })}>
              <div className="mb-1 text-sm text-gray-500">#{item.originalIndex + 1}</div> {/* Use originalIndex */}
              <Card rowData={item.row} />
            </div>
          ))}
        </div>
      ) : (
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Index</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Job Position</th>
              <th className="border px-4 py-2">Location</th>
              <th className="border px-4 py-2">Number</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate("/details", { state: { rowData: item.row, index: i } })}>
                <td className="border px-4 py-2">{item.originalIndex + 1}</td> {/* Use originalIndex */}
                {item.row.map((val, j) => (
                  <td key={j} className="border px-4 py-2">{val}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default List;