import { React, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FaUser, FaFileInvoiceDollar, FaCalendarCheck, FaCalendarDay } from 'react-icons/fa'; 
import { AiFillHome } from "react-icons/ai"; 
import { HiOutlineClipboardList, HiOutlineChartSquareBar } from "react-icons/hi";
import { CiSettings } from 'react-icons/ci'; 
import { IoMdClose } from 'react-icons/io';

export default function SideBar({ open, setOpen }) {
    const navigate = useNavigate();

    return (
        <>
            <div className="sideBarContainer"></div>
            {open ?
                <div className="z-30 fixed px-7 py-3 bg-[#1f4d12] h-screen min-w-fit navBar ">


                    <div className="flex justify-end"><button className="closeBtn" onClick={() => { setOpen(false) }}><IoMdClose className="text-2xl mb-3 text-red-600 cursor-pointer" /></button></div>
                    <ul className="flex flex-col gap-0.5">
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn cursor-pointer" onClick={()=>{navigate("/"); setOpen(false); }} ><AiFillHome className="mr-5 text-xl" />Home</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/customers"); setOpen(false); }} ><FaUser className="mr-5 text-xl" />Customers</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/customers-log"); setOpen(false); }} ><HiOutlineClipboardList className="mr-5 text-xl" />Customer Log</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/bill"); setOpen(false); }} ><FaFileInvoiceDollar className="mr-5 text-xl" />Bills</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/dashboard"); setOpen(false); }} ><HiOutlineChartSquareBar className="mr-5 text-xl" />Dashboard</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/dailysheet"); setOpen(false); }} ><FaCalendarCheck className="mr-5 text-xl" />Daily Sheet</button></li>
                        <li><button className="w-55 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/monthlyattendance"); setOpen(false); }} ><FaCalendarDay className="mr-5 text-xl" />Monthly Sheet</button></li>

                        <li><button className="w-55 fixed bottom-10 inline-flex items-center p-2 rounded-lg bg-[#E8F5E9] text-[#4CAF50] sideBarBtn" onClick={()=>{navigate("/settings"); setOpen(false); }} ><CiSettings className="mr-5 text-xl " />Settings</button></li>
                    </ul>
                </div>
                : null}

        </>
    )
}
