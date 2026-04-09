export function Table({ headers, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800">
          <tr>
            {headers.map((head) => (
              <th key={head} className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {rows.map((row, idx) => (
            <tr key={idx} className="bg-white/90 dark:bg-slate-900/80">
              {row.map((col, colIdx) => (
                <td key={colIdx} className="px-4 py-3 text-slate-700 dark:text-slate-200">
                  {col}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
