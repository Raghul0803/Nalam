import { React, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MdEdit, MdDelete } from "react-icons/md";

function CustomerManagement() {

  const [name, setName] = useState("");
  const [mobile_no, setPhno] = useState("");
  const [address, setAddress] = useState("");
  const [line, setLine] = useState("");

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios.get('/api/customers')
    .then(res => setCustomers(res.data))
    .catch(err => console.log("Axios error: ",err.message));
    
}, []);

  async function handleAddBtn() {

    if (!name || !mobile_no || !address || !line) {
      window.alert("Incomplete data!");
      return;
    }
    const body = { name, mobile_no, address, line };
    try {
      const res = await axios.post('/api/customers', body);
      console.log(res.data);

      if (res.data && res.data.customer) {

        setCustomers([...customers, { name, mobile_no, address, line }]);

        setName(""); setPhno(""); setAddress(""); setLine("");
      } else {
        alert("Failed to add: " + (res.data || "unknown"));
      }
    } catch (err) {
      if (err.response) {
      console.error("Server error:", err.response.status, err.response.data);
      alert("Server error: " + (err.response.data?.error || err.response.status));
    } else if (err.request) {
      console.error("No response:", err.request);
      alert("No response from server (network/CORS?)");
    } else {
      console.error("Axios error:", err.message);
      alert("Error: " + err.message);
    }
    }
  }

  async function handleDelete(id){
    if(!id) return;
    if(!window.confirm("Delete this customer?")) return;
    try{
      console.log(id);
      await axios.delete(`/api/customers/${id}`);
      setCustomers(prev => prev.filter(c => c.id!== id));
    }
    catch(err){
      console.error("Error in deleting: ",err.message);
    }
  }

async function handleEdit() {
  try{
    await axios.post('/api/customers/update')
  }
  catch(err){

  }
}

  return (
    <>
      <div className="inputFields">
        <input type="text" name='name' value={name} placeholder='Enter name' onChange={(e) => setName(e.target.value)} />
        <input type="text" name="address" value={address} placeholder='Enter address' onChange={(e) => setAddress(e.target.value)} />
        <input type="text" name='phone-no' value={mobile_no} placeholder='Enter Mobile Number' onChange={(e) => setPhno(e.target.value)} />
        <input type="text" name='line' value={line} placeholder='Enter line (eg: Line1)' onChange={(e) => setLine(e.target.value)} />
        <button id='addBtn' className="bg-[#4CAF50] text-[#F9FAF8]" onClick={() => { handleAddBtn() }}>Add</button>
      </div>

      {customers.length > 0 ?
        <div className="custDetails flex justify-center">
          <table className="border-collapse max-w-[90%] custTable">
            <thead className="bg-[#4CAF50] text-[#F9FAF8]">
              <tr>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Name</td>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Phone Number</td>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Address</td>
                <td className="font-semibold py-1 px-3 min-w-[200px] max-w-[250px]">Line</td>

                <td className="font-semibold py-1 w-[75px]">Edit</td>
                <td className="font-semibold py-1 w-[75px]">Delete</td>
              </tr>
            </thead>

            <tbody className="bg-[#FCFCFB] text-[#2E2E2E]">
              {customers.map((customer, id) => (
                
                <tr key={id} className="bg-[#FFFFFF] text-[#2E2E2E] hover:bg-(--green-400) hover:text-(--green-100) ">
                  <td className="py-0.5 px-3">{customer.name}</td>
                  <td className="py-0.5 px-3">{customer.mobile_no}</td>
                  <td className="py-0.5 px-3 wrap-break-words whitespace-normal">{customer.address}</td>
                  <td className="py-0.5 px-3">{customer.line}</td>

                  <td className="" id="edit">
                    <button className="cursor-pointer" onClick={()=> handleEdit(customer.id)}>
                      <MdEdit className="text-[#000000]" />
                    </button>
                  </td>
                  
                  <td className="" id="delete">
                    <button className="cursor-pointer" onClick={()=> {handleDelete(customer.id)}}>
                      <MdDelete className="text-[#ef3131]" />
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>
          </table>
        </div>
      : null};

    </>
  )
}

export default CustomerManagement