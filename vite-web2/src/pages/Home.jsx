import { Link, useNavigate  } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>ยินดีต้อนรับสู่หน้า HomePage</h1>
      <p>หน้านี้จะไม่แสดงเมนูนำทาง (nav)</p>

      {/* แบบลิงก์ */}
      <p>
        <Link to="/memberListpage">ไปที่หน้าข้อมูลสมาชิก</Link>
      </p>
      <p>
        <Link to="/insertmemberpage">insert </Link>
      </p>

      {/* แบบปุ่มใช้ navigate */}
      <button onClick={() => navigate("/memberListpage")}>
        ไปหน้า MemberList (ด้วยปุ่ม)
      </button>
      <br></br>
      <button onClick={() => navigate("/insertmemberpage")}>
        ไปหน้า InsertMember (ด้วยปุ่ม)
      </button>
      <br></br>
      <button onClick={() => navigate("/manageMemberpage")}>
        ไปหน้า ManageMember (ด้วยปุ่ม)
      </button>
      <br></br>
      <button onClick={() => navigate("/insertmarketpage")}>
        ไปหน้า InsertMarket (ด้วยปุ่ม)
      </button>
      <br></br>
      <button onClick={() => navigate("/marketListpage")}>
        ไปหน้า MarketList (ด้วยปุ่ม)
      </button>
      <br></br>
      <button onClick={() => navigate("/manageMarketrpage")}>
        ไปหน้า manageMarketrpage (ด้วยปุ่ม)
      </button>
      
    </div>
  );
}

export default HomePage;