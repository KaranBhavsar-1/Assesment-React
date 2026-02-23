import React from "react";

function Card({ rowData }) {
  const headers = ["Name", "Job Position", "Location", "Number", "Date", "Price"];

  return (
    <div className="rounded-lg p-1 mb-1">
    {/* // <div className="p-2 rounded "> */}
      <table className="text-left border-collapse">
        <tbody>
          {headers.map((header, i) => (
            <tr key={i}>
              <td className="border px-1 py-1 font-semibold bg-gray-100">{header}</td>
              <td className="border px-1 py-1">{rowData[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Card;