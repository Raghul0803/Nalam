// DailySheet.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";

function formatDate(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function DailySheet({ initialDate }) {
  const [date, setDate] = useState(initialDate || formatDate(new Date()));
  const [customers, setCustomers] = useState([]);
  const [rows, setRows] = useState({}); // map customer_id -> liters

  useEffect(() => {
    fetch("/api/customers").then(r => r.json()).then(setCustomers);
  }, []);

  useEffect(() => {
    fetch(`/api/daily_logs?date=${date}`).then(r => r.json()).then(data => {
      const map = {};
      data.forEach(d => { map[d.customer_id] = d.liters; });
      setRows(map);
    });
  }, [date]);

  function onChangeLiters(customerId, value) {
    setRows(prev => ({ ...prev, [customerId]: value }));
  }

  async function saveAll() {
    const payload = customers.map(c => ({
      customer_id: c.id,
      date,
      liters: Number(rows[c.id] || 0),
      note: ""
    }));
    const res = await fetch("/api/daily_logs/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows: payload })
    });
    if (res.ok) alert("Saved");
  }

  return (
    <>
    <Header />
    <div>
    <div className="custDetails pt-14 flex items-center justify-center align-middle flex-col">
      <h2 className="font-semibold text-2xl" >Daily Sheet — {date}</h2>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <table className="custTable border-collapse w-full mt-10 max-w-[75%]">
        <thead className="bg-[#4CAF50] text-[#F9FAF8]">
          <tr>
             <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Name</td>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Phone Number</td>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Litres</td>
                </tr>

        </thead>
        <tbody className="bg-[#FCFCFB] text-[#2E2E2E]">
          {customers.map(c => (
            <tr key={c.id} className="bg-[#FFFFFF] text-[#2E2E2E] hover:bg-(--green-400) hover:text-(--green-100) ">
              <td className="py-0.5 px-3">{c.name}</td>
              <td className="py-0.5 px-3">{c.mobile_no}</td>
              <td className="py-0.5 px-3">
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  value={rows[c.id] ?? ""}
                  onChange={(e) => onChangeLiters(c.id, e.target.value)}
                  className="w-28 border-none cursor-pointer"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4">
        <button onClick={saveAll} className="sticky bottom-28  px-4 py-2 bg-green-600 text-white rounded">Save All</button>
      </div>
    </div>
    </div>
    </>
  );
}
