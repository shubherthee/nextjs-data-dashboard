"use client"

import { table1Data } from "@/data/tableData"

export default function Table1() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Index</th>
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Value</th>
          </tr>
        </thead>
        <tbody>
          {table1Data.map((row) => (
            <tr key={row.index} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-2">{row.index}</td>
              <td className="border border-gray-300 px-4 py-2">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
