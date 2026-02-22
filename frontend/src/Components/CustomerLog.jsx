import { React, useState } from 'react'
import { FaCalendarCheck, FaCalendarDay } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Header from './Header';

function CustomerLog() {
  const navigate = useNavigate();

  const date = new Date();
  const [name, setName] = useState("");
    const [phno, setPhno] = useState("");
    const [address, setAddress] = useState("");
    const [line, setLine] = useState("");
  
    const [customers, setCustomers] = useState([]);
  
  return (
    <>
    <Header />
      <div className="flex flex-wrap justify-center items-center gap-20 min-h-svh" >
        <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/dailysheet") }}><FaCalendarCheck className="card-icon" />Daily Sheet</button>
        <button className="w-3xs h-48 bg-(--green-100) text-(--green-500) cursor-pointer justify-items-center card" onClick={() => { navigate("/monthlyattendance") }}><FaCalendarDay className="card-icon" />Monthly Sheet</button>
      </div>
    </>

  )
}

export default CustomerLog