import React from 'react'
import { useNavigate } from 'react-router-dom'

import { HiOutlineClipboardList, HiOutlineChartSquareBar } from "react-icons/hi";
import { FaUser, FaFileInvoiceDollar, FaCalendarCheck, FaCalendarDay } from 'react-icons/fa';

function Home() {
  const navigate = useNavigate();
  return (
    <>
<div className="homeComponent flex flex-wrap justify-center items-center gap-20 min-h-screen">
      <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/customers") }}><FaUser className="card-icon" />Customer Management</button>
      <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/customers-log") }}><HiOutlineClipboardList className="card-icon" />Customer Log</button>
      <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/bill") }}><FaFileInvoiceDollar className="card-icon" />Billing</button>
      <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/dashboard") }}><HiOutlineChartSquareBar className="card-icon" />Dashboard</button>
      
    </div>
    </>

  )
}

export default Home

