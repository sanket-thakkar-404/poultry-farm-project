import {FaUser} from "react-icons/fa";


function Header() {
 
  const today = new Date();
  // format the date
  const FormatDate = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

return (
  <>
    <nav className="bg-[#8B4513] text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          Poultry Farm Management System
        </div>
        <div className="flex items-center space-x-5">
          <span>{FormatDate}</span>
          <span className="flex items-center ml-2"> <FaUser className="mr-1"/> Admin </span>
          <button className="bg-white text-[#8B4513] px-3 py-1 rounded text-sm font-medium hover:bg-indigo-50">
            Logout
          </button>
        </div>
      </div>
    </nav>
  </>
);
}

export default Header;
