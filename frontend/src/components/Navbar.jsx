import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { useWishlist } from "../context/WishlistContext";

const publicLinks = [
  { to: "/home", label: "Home" },
  { to: "/hotels", label: "Hotels" },
];

const privateLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/bookings", label: "Bookings" },
];

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { count } = useWishlist();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition ${
      isActive ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-brand-50"
    }`;

  const links = isAuthenticated ? [...publicLinks, ...privateLinks] : publicLinks;

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-sand/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white font-display text-lg">S</span>
          <span className="font-display text-xl font-bold">StayPK</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink to="/wishlist" className={linkClass} aria-label="Wishlist">
                ♥ {count > 0 && <span className="ml-1">{count}</span>}
              </NavLink>
              <NavLink to="/notifications" className={linkClass} aria-label="Notifications">
                <span className="relative">
                  🔔
                  {unreadCount > 0 && (
                    <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </span>
              </NavLink>
              <span className="hidden text-sm text-brand-700 lg:inline">
                {user?.name?.split(" ")[0] || "Traveller"}
              </span>
              <button type="button" onClick={handleLogout} className="btn-outline">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">
                Log in
              </Link>
              <Link to="/register" className="btn-primary">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="grid h-10 w-10 place-items-center rounded-xl border border-brand-100 md:hidden"
        >
          <span className="text-lg">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-brand-100 bg-sand md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <NavLink to="/wishlist" className={linkClass}>
                  Wishlist ({count})
                </NavLink>
                <NavLink to="/notifications" className={linkClass}>
                  Notifications {unreadCount > 0 ? `(${unreadCount})` : ""}
                </NavLink>
                <button type="button" onClick={handleLogout} className="btn-outline mt-2">
                  Log out
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link to="/login" className="btn-outline flex-1">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary flex-1">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
