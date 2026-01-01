interface DataTableProps {
  headers: string[];
  rows: (string | number | React.ReactNode)[][];
}

export default function DataTable({ headers, rows }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {headers.map((header, i) => (
              <th key={i} className="text-left py-3 px-4 font-semibold text-[var(--muted)]">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg)] transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="py-3 px-4 text-[var(--text)]">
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
