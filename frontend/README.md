# StayPK — Tourist Frontend

Tourist-facing frontend for the StayPK hotel booking platform.
Built with **React 18 + Vite + React Router v6 + Axios + Tailwind CSS** — plain JavaScript, **no TypeScript**.

## Quick start

```bash
npm install
cp .env.example .env      # set VITE_API_BASE_URL to your backend
npm run dev               # http://localhost:5173
npm run build             # production build in /dist
```

## Pages / routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing | public |
| `/home` | Home (search + featured hotels) | public |
| `/hotels` | Hotel listing (search, filters, sort) | public |
| `/hotels/:id` | Hotel details | public |
| `/login` | Login | public |
| `/register` | Register | public |
| `/dashboard` | Tourist dashboard | protected |
| `/booking/:hotelId` | Booking page | protected |
| `/bookings` | Booking history | protected |
| `/wishlist` | Wishlist | protected |
| `/notifications` | Notifications | protected |
| `*` | 404 page | public |

Protected routes are wrapped in `components/ProtectedRoute.jsx`, which redirects
unauthenticated users to `/login` and remembers where they came from.

## Folder structure

```
src/
├── api/               Axios instance + one service file per API group
│   ├── axiosClient.js     baseURL, token interceptor, error normaliser
│   ├── authApi.js         login / register / profile
│   ├── hotelApi.js        all hotels / single hotel / search
│   ├── bookingApi.js      create booking / history / cancel
│   ├── wishlistApi.js     get / add / remove
│   ├── notificationApi.js get / read / read-all / delete
│   └── mockData.js        demo fallback data (delete when API is live)
├── components/        Reusable UI (Navbar, Footer, Layout, HotelCard,
│                      SearchBar, HotelFilters, Loader, SkeletonCard,
│                      ErrorMessage, EmptyState, RatingStars,
│                      WishlistButton, PageHeader, ProtectedRoute)
├── context/           AuthContext, WishlistContext, NotificationContext
├── hooks/             useDebounce, useDocumentTitle
├── pages/             One file per page listed above
├── utils/             constants.js, format.js, validation.js
├── App.jsx            Providers + route table
├── main.jsx           React entry
└── index.css          Tailwind + design-system component classes
```

## Expected API endpoints

| Feature | Method & path |
|---|---|
| Login | `POST /auth/login` |
| Register | `POST /auth/register` |
| Get all hotels | `GET /hotels` |
| Get single hotel | `GET /hotels/:id` |
| Search hotels | `GET /hotels/search?keyword&city&maxPrice&minRating&checkIn&checkOut&guests` |
| Create booking | `POST /bookings` |
| Booking history | `GET /bookings/my-bookings` |
| Cancel booking | `PATCH /bookings/:id/cancel` |
| Wishlist | `GET /wishlist`, `POST /wishlist`, `DELETE /wishlist/:hotelId` |
| Notifications | `GET /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`, `DELETE /notifications/:id` |

Responses are read flexibly (`data.hotels`, `data.data` or a plain array), so
minor differences in your backend response shape still work.

## Features

- Hotel search by keyword/city/date/guests with debounced input
- Filters: city, max price slider, minimum rating, amenities, sorting
- Responsive navigation with mobile menu, wishlist and notification badges
- Booking form with full client-side validation and live price summary
- Booking history with status tabs and cancellation
- Wishlist with optimistic add/remove
- Notifications with read / read-all / delete
- Loading skeletons, spinners, error messages with retry, empty states
- Auth stored in `localStorage`, injected into every request via Axios interceptor

## Demo mode

If the backend is unreachable (network error, no status code), the app falls back
to sample data so the UI can be reviewed. Once your API is running, all data comes
from the server. Remove `src/api/mockData.js` and the `if (!err.status)` fallbacks
to disable this behaviour.
