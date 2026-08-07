import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">StayPK</p>
          <p className="mt-2 text-sm text-brand-700">
            Verified stays across Pakistan — from Karachi rooftops to Hunza terraces.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-brand-700">
            <li><Link to="/hotels" className="hover:underline">All hotels</Link></li>
            <li><Link to="/hotels?city=Hunza" className="hover:underline">Hunza</Link></li>
            <li><Link to="/hotels?city=Skardu" className="hover:underline">Skardu</Link></li>
            <li><Link to="/hotels?city=Lahore" className="hover:underline">Lahore</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-brand-700">
            <li><Link to="/dashboard" className="hover:underline">Dashboard</Link></li>
            <li><Link to="/bookings" className="hover:underline">Booking history</Link></li>
            <li><Link to="/wishlist" className="hover:underline">Wishlist</Link></li>
            <li><Link to="/notifications" className="hover:underline">Notifications</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Support</h3>
          <p className="mt-3 text-sm text-brand-700">help@staypk.com</p>
          <p className="text-sm text-brand-700">+92 300 000 0000</p>
        </div>
      </div>
      <div className="border-t border-brand-100 py-4 text-center text-xs text-brand-700">
        © {new Date().getFullYear()} StayPK. All rights reserved.
      </div>
    </footer>
  );
}
