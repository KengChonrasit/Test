import { Link, useNavigate } from "react-router-dom";
import { FaUsers, FaStore, FaPlusCircle, FaCog } from "react-icons/fa";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        ยินดีต้อนรับสู่หน้า <span className="text-blue-500">HomePage</span>
      </h1>
      <p className="text-gray-600 mb-8">เลือกเมนูด้านล่างเพื่อไปยังหน้าต่างๆ</p>

      {/* แบบลิงก์ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        <Link
          to="/memberListpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaUsers className="text-blue-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">หน้าข้อมูลสมาชิก</p>
        </Link>

        <Link
          to="/marketListpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaStore className="text-green-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">หน้าข้อมูลตลาด</p>
        </Link>

        <Link
          to="/insertmemberpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaPlusCircle className="text-purple-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">เพิ่มสมาชิก</p>
        </Link>

        <Link
          to="/manageMemberpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaCog className="text-yellow-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">จัดการสมาชิก</p>
        </Link>

        <Link
          to="/insertmarketpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaPlusCircle className="text-indigo-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">เพิ่มตลาด</p>
        </Link>

        <Link
          to="/manageMarketrpage"
          className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform"
        >
          <FaCog className="text-pink-500 text-4xl mb-4" />
          <p className="text-lg font-semibold">จัดการตลาด</p>
        </Link>
      </div>

      {/* ปุ่ม Navigate */}
      <div className="mt-10 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">ปุ่มลัด</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/memberListpage")}
            className="bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
          >
            MemberList
          </button>
          <button
            onClick={() => navigate("/marketlistpage")}
            className="bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
          >
            MarketList
          </button>
          <button
            onClick={() => navigate("/insertmemberpage")}
            className="bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition"
          >
            InsertMember
          </button>
          <button
            onClick={() => navigate("/manageMemberpage")}
            className="bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition"
          >
            ManageMember
          </button>
          <button
            onClick={() => navigate("/insertmarketpage")}
            className="bg-indigo-500 text-white py-3 rounded-lg hover:bg-indigo-600 transition"
          >
            InsertMarket
          </button>
          <button
            onClick={() => navigate("/manageMarketrpage")}
            className="bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition"
          >
            ManageMarket
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
