import { React, useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/quicksand/700.css";
import "@fontsource/inter/400.css";

import Home from './Components/Home'
import CustomerManagement from './Components/CustomerManagement'
import BillGenerator from './Components/BillGenerator'
import CustomerLog from './Components/CustomerLog'
import MonthlyExpense from './Components/MonthlyExpense'
import SideBar from './Components/SideBar'
import Dashboard from "./Components/Dashboard"
import Header from './Components/Header';

import { GiHamburgerMenu } from 'react-icons/gi';
import MonthlyAttendance from './Components/MonthlyAttendance';
import DailySheet from './Components/DailySheet';
import Settings from './Components/Settings';


function App() {

  return (
    <>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/customers" element={<CustomerManagement />} />
        <Route path="/customers-log" element={<CustomerLog />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bill" element={<BillGenerator />} />
        <Route path="/dailysheet" element={<DailySheet />} />
        <Route path="/monthlyattendance" element={<MonthlyAttendance />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

      
      

      {/* <CustomerManagement/> */}
      
    </>
  )
}

export default App