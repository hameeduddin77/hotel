import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import useDocumentTitle from "../hooks/useDocumentTitle";

const highlights = [
  { title: "Verified stays", text: "Every hotel is checked by our local team before it goes live." },
  { title: "Instant confirmation", text: "Book in under a minute and get confirmation right away." },
  { title: "Pay in rupees", text: "Transparent PKR pricing with no hidden service charges." },
];

const destinations = [
  { city: "Hunza", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80" },
  { city: "Skardu", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" },
  { city: "Lahore", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80" },
  { city: "Karachi", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80" },
];

export default function Landing() {
  useDocumentTitle("Discover & book hotels across Pakistan");

  return (
    <>
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="Mountain landscape in northern Pakistan"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="container-page relative py-20 sm:py-28">
          <p className="chip bg-white/15 text-white">Pakistan's tourist stay network</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Find your next stay, from the Karakoram to the Karachi coast.
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85">
            Search hundreds of verified hotels, compare prices, save favourites and book in a few taps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/hotels" className="btn bg-white text-brand-800 hover:bg-brand-50">
              Browse hotels
            </Link>
            <Link to="/register" className="btn border border-white/60 text-white hover:bg-white/10">
              Create free account
            </Link>
          </div>
          <div className="mt-10">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-4 py-14 sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="card p-6">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-brand-700">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="container-page pb-16">
        <h2 className="text-2xl font-bold">Popular destinations</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <Link
              key={d.city}
              to={`/hotels?city=${d.city}`}
              className="group relative h-48 overflow-hidden rounded-2xl shadow-card"
            >
              <img
                src={d.image}
                alt={d.city}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-lg font-semibold text-white">
                {d.city}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
