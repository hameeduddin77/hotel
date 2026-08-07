import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { NotificationProvider } from "./context/NotificationContext";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import HotelListing from "./pages/HotelListing";
import HotelDetails from "./pages/HotelDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import Wishlist from "./pages/Wishlist";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WishlistProvider>
          <NotificationProvider>
            <Routes>
              <Route element={<Layout />}>
                {/* Public routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/home" element={<Home />} />
                <Route path="/hotels" element={<HotelListing />} />
                <Route path="/hotels/:id" element={<HotelDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/booking/:hotelId" element={<Booking />} />
                  <Route path="/bookings" element={<BookingHistory />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/notifications" element={<Notifications />} />
                </Route>

                <Route path="/hotel/:id" element={<Navigate to="/hotels" replace />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </NotificationProvider>
        </WishlistProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
