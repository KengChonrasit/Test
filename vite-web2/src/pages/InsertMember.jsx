import '../App.css'
import React, { useState } from 'react';
import {insertMember} from '../connectAPI/callMember';
import { useNavigate } from 'react-router-dom'; 

function InsertMember() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [message, setMessage] = useState(''); // เพิ่ม state สำหรับ message
  const navigate = useNavigate();

  const handleSubmit = async () => {
    // สร้าง object memberData
    const memberData = { 
      name: name,
      age: age
    };

    try {
      const data = await insertMember(memberData); //  ส่ง memberData เข้าไป
      setMessage(data.message);
      navigate("/manageMemberpage");
    } catch (err) {
      setMessage("เกิดข้อผิดพลาด: " + err.message);
    }
  };

  const handleCancle = () => {
    setName(''); 
    setAge('');
  };

  return (
    <>
      <p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="กรอกชื่อ"
      />
      </p>
      <p>
      <input
        type="text"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="กรอกอายุ"
      />
      </p>
      <p>
        <button onClick={handleSubmit}>Submit</button> 
        <button onClick={handleCancle}>Cancle</button>
      </p>
        {/* แสดงข้อความตอบกลับจาก API */}
        {message && <p>{message}</p>}
    </>
  );
}

export default InsertMember;