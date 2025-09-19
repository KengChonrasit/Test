import React, { useEffect, useState } from "react";
import { getMarket } from "../ConnectAPI/callMarket";

function MarketList() {
  const [Market, setMarket] = useState([]);

  const fetchMarket = async () => {
    try {
      const data = await getMarket();
      setMarket(data);
    } catch (err) {
      console.error("โหลดข้อมูลล้มเหลว:", err);
    }
  };

  useEffect(() => {
    fetchMarket();
  }, []);

  return (
    <div>
      <h2>สินค้า</h2>
      {Market.map((market) => (
        <div key={market.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
          <p><b>ID:</b> {market.id}</p>
          <p><b>ชื่อ:</b> {market.name}</p>
          <p><b>ราคา:</b> {market.price}</p>
          <p><b>หมวดหมู่:</b> {market.category}</p>
          <p><b>จำนวนคงเหลือ:</b> {market.stock}</p>
          <img 
            src={market.image_url} 
            alt={market.name} 
            style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
        </div>
      ))}
    </div>
  );
}

export default MarketList;
