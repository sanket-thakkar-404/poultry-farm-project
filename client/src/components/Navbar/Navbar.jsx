import { Link, useLocation } from "react-router-dom";
import {
  FaBoxes,
  FaShoppingCart,
  FaReceipt,
  FaChartBar,
  FaEnvelope,
  FaBuilding,
  FaSync,
} from "react-icons/fa";

function Navbar() {
  const location = useLocation(); // to check current route
  const currentPath = location.pathname;

  const tabs = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <FaChartBar />,
      path: "/",
    },
    { id: "sales", label: "Sales", icon: <FaReceipt />, path: "/sales" },
    {
      id: "purchase",
      label: "Purchase",
      icon: <FaShoppingCart />,
      path: "/purchase",
    },
    {
      id: "inventory",
      label: "Inventory",
      icon: <FaBoxes />,
      path: "/inventory",
    },
    {
      id: "Updates",
      label: "Updates",
      icon: <FaSync />,
      path: "/updates",
    },
  ];

  return (
    <div className="bg-white shadow-md">
      <nav className="container mx-auto">
        <ul className="flex overflow-x-auto whitespace-nowrap gap-4 justify-end px-4">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <Link to={tab.path}>
                <span
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 ${
                    currentPath === tab.path
                      ? "border-[#8B4513] text-[#8B4513]"
                      : "border-transparent text-gray-500 "
                  }`}
                >
                  {tab.icon} {tab.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
