import React, { useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance'

const Dashboard = () => {
  const [user,setUser] = useState(null);
  const [loading,setLoading]=useState(false);
  const formatIST = (utcTime) => {
  return new Date(utcTime).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}; // console.log(JSON.parse(userData));
  useEffect(()=>{
    setLoading(true);
    try {
      const userData=localStorage.getItem("UserData");
      setUser(JSON.parse(userData));
      

    } catch (error) {
      console.log(error);
      alert("Error fetching user data");
      
    }finally{
    setLoading(false);
    }

  },[])
  if(loading) return <div className='card'>Loading UserData ...</div>
  return (
    <div className='card'>
      <div>Dashboard</div>
      <p><strong>Name:</strong>{user?.name}</p>
      <p><strong>Email:</strong>{user?.email}</p>
      <p><strong>isVerified:</strong>{user?.isVerified?"Yes":"No"}</p>
      <p><strong>createdAt:</strong> {formatIST(user?.createdAt)}</p>
    </div>
  )
}

export default Dashboard;