import { useState } from "react";
import { GrCloud } from "react-icons/gr";
import { LuMenu, LuX } from "react-icons/lu";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearLogin, getLoggedInUserName, isAdmin, isLoggedIn } from "../service/AuthService";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm tracking-wide transition-colors ${
    isActive ? "text-primary" : "text-base-content/70 hover:text-base-content"
  }`;

export default function NavBarComponent() {
  const beLogin = isLoggedIn();
  const beAdmin = isAdmin();
  const username = getLoggedInUserName();
  const navigator = useNavigate();
  const [open, setOpen] = useState(false);

  const logoutHandler = () => {
    clearLogin();
    navigator("/login");
    window.location.reload();
  };

  const closeMenu = () => setOpen(false);

  // Desktop နဲ့ mobile မီနူး နှစ်ခုလုံးမှာ သုံးတဲ့ link စာရင်း
  const links = (
    <>
      <NavLink to="/" end className={linkClass} onClick={closeMenu}>
        Home
      </NavLink>
      <NavLink to="/rooms" className={linkClass} onClick={closeMenu}>
        Rooms
      </NavLink>
      {beAdmin && (
        <NavLink to="/admin-room" className={linkClass} onClick={closeMenu}>
          Manage Rooms
        </NavLink>
      )}
      {beAdmin && (
        <NavLink to="/admin-staff" className={linkClass} onClick={closeMenu}>
          Receptionists
        </NavLink>
      )}
      {beLogin && (
        <NavLink to="/booking-history" className={linkClass} onClick={closeMenu}>
          Booking History
        </NavLink>
      )}
    </>
  );

  const authButtons = beLogin ? (
    <>
      {username && <span className="text-sm text-base-content/60">Hi, {username}</span>}
      <button onClick={logoutHandler} className="btn btn-outline btn-primary btn-sm rounded-full px-5">
        Logout
      </button>
    </>
  ) : (
    <>
      <NavLink to="/login" className={linkClass} onClick={closeMenu}>
        Login
      </NavLink>
      <Link to="/register" onClick={closeMenu} className="btn btn-primary btn-sm rounded-full px-5">
        Register
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-base-100/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <GrCloud className="text-primary" size={26} />
          <span className="font-display text-2xl font-semibold tracking-wide">Cloudy Hotel</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">{links}</nav>
        <div className="hidden items-center gap-4 md:flex">{authButtons}</div>

        <button
          type="button"
          className="text-base-content md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <LuX size={24} /> : <LuMenu size={24} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 md:hidden">
          {links}
          <div className="flex items-center gap-4 pt-2">{authButtons}</div>
        </div>
      )}
    </header>
  );
}
