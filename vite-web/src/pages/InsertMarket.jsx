import '../App.css'
import React, { useState } from 'react';
import {insertMarket} from '../ConnectAPI/callMarket';
import { useNavigate } from 'react-router-dom'; 

function InsertMarket() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [image_url, setImage_url] = useState('');
  const [message, setMessage] = useState(''); // เพิ่ม state สำหรับ message
  const navigate = useNavigate();


  const handleSubmit = async () => {
    // สร้าง object memberData
    const marketData = { 
      name: name,
      price: price,
      category: category,
      stock: stock,
      image_url: image_url
    };

    try {
      const data = await insertMarket(marketData); //  ส่ง memberData เข้าไป
      setMessage(data.message);
      navigate("/marketListpage");
    } catch (err) {
      setMessage("เกิดข้อผิดพลาด: " + err.message);
    }
  };

  const handleCancle = () => {
    setName(''); 
    setPrice('');
    setCategory('');
    setStock('');
    setImage_url('');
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
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="กรอกราคา"
      />
      </p>
      <p>
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="กรอกสินค้า"
      />
      </p>
      <p>
      <input
        type="text"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        placeholder="กรอกสินค้าในสต็อก"
      />
      </p>
      <p>
      <input
        type="text"
        value={image_url}
        onChange={(e) => setImage_url(e.target.value)}
        placeholder="กรอกURL"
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

export default InsertMarket;