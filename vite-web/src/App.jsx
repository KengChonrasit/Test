import { Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import MemberList from "./pages/MemberList";
import MarketList from "./pages/MarketList";
import InsertMember from "./pages/InsertMember";
import ManageMember from "./pages/ManageMember";
import InsertMarket from "./pages/InsertMarket";
import ManageMarket from "./pages/ManageMarket";


function App() {
 
  return (
    <div style={{ padding: "1rem" }}>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memberListpage" element={<MemberList />} />
        <Route path="/marketListpage" element={<MarketList />} />
        <Route path="/insertmemberpage" element={<InsertMember />} />
        <Route path="/manageMemberpage" element={<ManageMember />} />
        <Route path="/insertmarketpage" element={<InsertMarket />} />
        <Route path="/manageMarketrpage" element={<ManageMarket />} />
      </Routes>
    </div>
  );
}

export default App;