import React, { useEffect, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
 // add this file (styles below)

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

export default function MonthlyAttendance({ month: propMonth }) {
  const [searchParams] = useSearchParams();
  const params = useParams();
  const monthFromQuery = searchParams.get("month");
  const monthFromParams = params.month;
  const month = propMonth || monthFromQuery || monthFromParams || new Date().toISOString().slice(0,7);

  const [customers, setCustomers] = useState(null);
  const [logs, setLogs] = useState(null);
  const [matrix, setMatrix] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true); setError("");
    fetch("/api/customers")
      .then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(setCustomers)
      .catch(err => setError("Failed loading customers: " + err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!month) return;
    setLoading(true); setError("");
    fetch(`/api/daily_logs/month?month=${encodeURIComponent(month)}`)
      .then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(setLogs)
      .catch(err => { console.error(err); setError("Failed loading logs: " + err.message); setLogs([]); })
      .finally(() => setLoading(false));
  }, [month]);

  useEffect(() => {
    if (!logs) return;
    const m = {};
    logs.forEach(l => {
      const cid = String(l.customer_id);
      if (!m[cid]) m[cid] = {};
      m[cid][l.date] = Number(l.liters);
    });
    setMatrix(m);
  }, [logs]);

  if (!month) return <div className="p-4 text-red-600">Month not provided</div>;
  const [y, mStr] = month.split("-");
  if (!y || !mStr || isNaN(+y) || isNaN(+mStr)) return <div className="p-4 text-red-600">Invalid month format (YYYY-MM)</div>;

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!customers) return <div className="p-6">Loading customers...</div>;
  if (customers.length === 0) return <div className="p-6">No customers found</div>;

  const days = getDaysInMonth(Number(y), Number(mStr));

  return (
    <div className="p-6 py-11 ">
      <h2 className="text-lg font-semibold text-[#2E2E2E] mb-4">Monthly Attendance — {month}</h2>

      {/* scroll container */}
      <div className="attendance-wrapper border rounded-md overflow-auto shadow-sm">
        <table className="attendance-table min-w-max w-full table-auto">
          <thead>
            <tr>
              <th className="first-col sticky-col text-left">Name</th>

              {Array.from({ length: days }, (_, i) => (
                <th key={i} className="day-col text-center text-xs font-medium">{String(i+1).padStart(2,"0")}</th>
              ))}

              <th className="summary-col text-right">Total Days</th>
              <th className="summary-col text-right">Total Liters</th>
              <th className="summary-col text-right">Total Amount</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c, rowIdx) => {
              const cid = String(c.id);
              const rowMap = matrix[cid] || {};
              let daysPresent = 0, totalLiters = 0;
              return (
                <tr key={cid} className={rowIdx % 2 === 0 ? "bg-white" : "bg-[#FCFCFB]"}>
                  <td className="first-col sticky-col py-3 px-4 font-medium text-sm">{c.name || `#${cid}`}</td>

                  {Array.from({ length: days }, (_, i) => {
                    const date = `${month}-${String(i+1).padStart(2,"0")}`;
                    const val = rowMap[date] ?? null;
                    if (val !== null && Number(val) > 0) { daysPresent++; totalLiters += Number(val); }
                    return <td key={i} className="day-cell text-center px-3 py-3 text-sm">{val !== null ? Number(val).toFixed(2) : "-"}</td>;
                  })}

                  <td className="summary-col text-right px-4 py-3 font-medium">{daysPresent}</td>
                  <td className="summary-col text-right px-4 py-3 font-medium">{totalLiters.toFixed(2)}</td>
                  <td className="summary-col text-right px-4 py-3 font-medium">{totalLiters*daysPresent}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
