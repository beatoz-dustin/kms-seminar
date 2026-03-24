"use client";

interface TableProps {
  headers: string[];
  rows: string[][];
  highlightCol?: number;
}

export default function Table({ headers, rows, highlightCol }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-800/60">
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-2.5 text-left text-gray-300 font-semibold border-b border-gray-700"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={ri % 2 === 0 ? "bg-gray-900/40" : "bg-gray-900/20"}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-2 border-b border-gray-800/50 ${
                    ci === highlightCol ? "text-cyan-400 font-medium" : "text-gray-300"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
