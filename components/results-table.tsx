import type { QueryResult } from "@/lib/facts/client-db";

const isUrl = (value: unknown): value is string => typeof value === "string" && /^https?:\/\/\S+$/.test(value);

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

export function ResultsTable({ result }: { result: QueryResult }) {
  if (result.rows.length === 0) {
    return <p className="px-4 py-6 text-sm text-muted">No rows. The database has nothing on that.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line font-mono text-xs uppercase tracking-wider text-muted">
            {result.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-2 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {result.rows.map((row, index) => (
            <tr key={index} className="border-b border-line/60 align-top last:border-0">
              {result.columns.map((column) => {
                const value = row[column];
                const text = formatCell(value);
                return (
                  <td key={column} className={`max-w-md px-4 py-2 leading-relaxed ${value === null ? "text-muted" : ""}`}>
                    {isUrl(value) ? (
                      <a href={value} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
