import { FaProjectDiagram, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 text-xl font-bold border-b border-slate-700">
        PMS
      </div>

      <div className="flex-1 p-4">
        <div className="flex items-center gap-3 p-3 hover:bg-slate-700 rounded cursor-pointer">
          <FaProjectDiagram />
          <span>Projects</span>
        </div>
      </div>

      <button
        onClick={logout}
        className="p-4 flex items-center gap-2 bg-red-600 hover:bg-red-700"
      >
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}