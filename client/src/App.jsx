import Header from "./components/HeaderBar/Header";
import Sales from "./components/SalesBar/sales";
import Navbar from "./components/Navbar/Navbar";
import ErrorBoundary from "./components/ErrorHandling/ ErrorBoundary";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Purchase from "./components/purchaseBar/Purchase";
import Inventory from "./components/InventoryBar/inventory";
import DashBoard from "./components/DashboardBar/Dashboard";
import ContactUs from "./components/ContactUs/ContactUs";
import AboutUs from "./components/AboutUs/AboutUs";
import Updates from "./components/Updates/Updates";
function App() {
  return (
    <ErrorBoundary>
      <Router>
      <Header />
      <Navbar />
      <div className="min-h-screen bg-gray-50 overflow-hidden ">
        <Routes>
          <Route path="/" element={<DashBoard/>} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/inventory" element={<Inventory />} />
           <Route path="/updates" element={<Updates/>} />
        </Routes>
      </div>
    </Router>
    </ErrorBoundary>
  );
}

export default App;
