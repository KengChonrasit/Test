import React, { useEffect, useState } from "react";
import { getMembers, deleteMember, updateMember } from "../connectAPI/callMember";

function ManageMember() {
  const [members, setMembers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");

  const fetchMembers = async () => {
    try {
      const data = await getMembers();
      setMembers(data);
    } catch (err) {
      console.error("โหลดข้อมูลล้มเหลว:", err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id) => {
    console.log("ID:",id)
    await deleteMember(id);
    fetchMembers();
  };

  const handleEdit = (member) => {
    setEditId(member.id);
    setEditName(member.name);
    setEditAge(member.age);
  };

  const handleUpdate = async (id) => {
    console.log("handleUpdate ",id);
    await updateMember(id, { name: editName, age: editAge });
    setEditId(null);
    fetchMembers();
  };

  return (
    <div>
      <h2> รายชื่อผู้ใช้</h2>
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>ชื่อ</th>
            <th>อีเมล</th>
            <th>การจัดการ</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              {editId === member.id ? (
                <>
                  <td>{member.id}</td>
                  <td>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={editAge}
                      onChange={(e) => setEditAge(e.target.value)}
                    />
                  </td>
                  <td>
                    <button onClick={() => handleUpdate(member.id)}>บันทึก</button>
                    <button onClick={() => setEditId(null)}>ยกเลิก</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.age}</td>
                  <td>
                    <button onClick={() => handleEdit(member)}>แก้ไข</button>
                    <button onClick={() => handleDelete(member.id)}>ลบ</button>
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

export default ManageMember;