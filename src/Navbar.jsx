import { UserButton } from "@clerk/clerk-react";
import { FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      {/* LEFT SIDE */}
      <h2 className="logo">IdeaBucket</h2>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <FaHome
          className="home-icon"
          onClick={() => navigate("/")}
        />
        <UserButton />
      </div>
    </div>
  );
};

export default Navbar;