import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { addToWishlist, getWishlist, removeFromWishlist } from "../api/wishlistApi";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);
const LOCAL_KEY = "staypk_wishlist";

const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await getWishlist();
      const list = data.wishlist || data.data || data || [];
      setItems(Array.isArray(list) ? list : []);
    } catch (err) {
      if (!err.status) setItems(readLocal());
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isWishlisted = useCallback(
    (hotelId) => items.some((item) => (item.hotel?._id || item._id || item.hotelId) === hotelId),
    [items]
  );

  const toggle = useCallback(
    async (hotel) => {
      const hotelId = hotel._id || hotel.id;
      const already = isWishlisted(hotelId);
      // optimistic update
      setItems((prev) =>
        already
          ? prev.filter((item) => (item.hotel?._id || item._id || item.hotelId) !== hotelId)
          : [...prev, hotel]
      );
      try {
        if (already) await removeFromWishlist(hotelId);
        else await addToWishlist(hotelId);
      } catch (err) {
        if (!err.status) {
          const next = already
            ? readLocal().filter((item) => (item._id || item.id) !== hotelId)
            : [...readLocal().filter((i) => (i._id || i.id) !== hotelId), hotel];
          localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
        } else {
          setError(err.message);
          refresh();
        }
      }
    },
    [isWishlisted, refresh]
  );

  const value = useMemo(
    () => ({ items, count: items.length, loading, error, refresh, toggle, isWishlisted }),
    [items, loading, error, refresh, toggle, isWishlisted]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return ctx;
};
