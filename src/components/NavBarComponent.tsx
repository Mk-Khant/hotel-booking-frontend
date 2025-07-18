import { GrCloud } from "react-icons/gr";
import { Link, useNavigate } from "react-router-dom";
import { isAdmin, isLoggedIn } from "../service/AuthService";

export default function NavBarComponent() {
  const beLogin = isLoggedIn();
  const beAdmin = isAdmin();
  const navigator = useNavigate();

  const logoutHandler = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigator("/login");
    window.location.reload();
  };

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="flex-1 flex items-center space-x-2">
        <GrCloud color="#3b82f6" size={30} />
        <Link to="/" className="text-2xl font-bold">
          Cloudy Hotel
        </Link>
      </div>
      <div className="flex-none">
        <div className="flex items-center space-x-4">
          <Link to="/" className="btn btn-ghost">
            Home
          </Link>
          <Link to="/rooms" className="btn btn-ghost">
            Rooms
          </Link>
          {beAdmin && (
            <Link to="/admin-room" className="btn btn-ghost">
              Manage Rooms
            </Link>
          )}
          {beLogin && (
            <Link to="/booking-history" className="btn btn-ghost">
              Booking History
            </Link>
          )}
          {!beLogin && (
            <>
              <Link to="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn btn-ghost">
                Register
              </Link>
            </>
          )}
          {beLogin && (
            <button onClick={logoutHandler} className="btn btn-ghost">
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}