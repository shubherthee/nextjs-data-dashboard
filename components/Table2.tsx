"use client"

import { getTable2Data } from "@/data/tableData"

export default function Table2() {
  const table2Data = getTable2Data()

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Category</th>
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Value</th>
          </tr>
        </thead>
        <tbody>
          {table2Data.map((row) => (
            <tr key={row.category} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-2">{row.category}</td>
              <td className="border border-gray-300 px-4 py-2 font-semibold">{row.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
