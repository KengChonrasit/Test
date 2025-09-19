import React, { useEffect, useState } from "react";
import { getMarket, deleteMarket, updateMarket } from "../ConnectAPI/callMarket";

function ManageMarket() {
  const [Market, setMarket] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editImage_url, setEditImage_url] = useState("");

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

  const handleDelete = async (id) => {
    try {
      await deleteMarket(id);
      fetchMarket();
    } catch (err) {
      console.error("ลบไม่สำเร็จ:", err);
    }
  };

  const handleEdit = (market) => {
    setEditId(market.id);
    setEditName(market.name);
    setEditPrice(market.price);
    setEditCategory(market.category);
    setEditStock(market.stock);
    setEditImage_url(market.image_url);
  };

  const handleUpdate = async (id) => {
    try {
      await updateMarket(id, {
        name: editName,
        price: parseFloat(editPrice), // แปลงเป็นตัวเลข
        category: editCategory,
        stock: parseInt(editStock),
        image_url: editImage_url
      });
      setEditId(null);
      fetchMarket();
    } catch (err) {
      console.error("อัปเดตไม่สำเร็จ:", err.response ? err.response.data : err.message);
    }
  };

  return (
    <div>
      <h2>จัดการสินค้า</h2>
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>ชื่อ</th>
            <th>ราคา</th>
            <th>ประเภท</th>
            <th>สต็อก</th>
            <th>รูปภาพ</th>
            <th>การจัดการ</th>
          </tr>
        </thead>
        <tbody>
          {Market.map((market) => (
            <tr key={market.id}>
              {editId === market.id ? (
                <>
                  <td>{market.id}</td>
                  <td>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editStock}
                      onChange={(e) => setEditStock(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={editImage_url}
                      onChange={(e) => setEditImage_url(e.target.value)}
                    />
                  </td>
                  <td>
                    <button onClick={() => handleUpdate(market.id)}>บันทึก</button>
                    <button onClick={() => setEditId(null)}>ยกเลิก</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{market.id}</td>
                  <td>{market.name}</td>
                  <td>{market.price}</td>
                  <td>{market.category}</td>
                  <td>{market.stock}</td>
                  <td>
                    <img src={market.image_url} alt={market.name} width="50" />
                  </td>
                  <td>
                    <button onClick={() => handleEdit(market)}>แก้ไข</button>
                    <button onClick={() => handleDelete(market.id)}>ลบ</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageMarket;
