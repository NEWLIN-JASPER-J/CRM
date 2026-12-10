import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer" onClick={() => navigate("/home")}>
          CRM System
        </h1>
        <nav className="flex space-x-6 text-lg">
          <button onClick={() => navigate("/home")} className="hover:text-gray-200">Home</button>
          <button onClick={handleLogout} className="bg-red-500 px-4 py-1 rounded-full hover:bg-red-600">Logout</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
