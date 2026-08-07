import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-md">
        <p className="font-display text-7xl font-bold text-brand-600">404</p>
        <h1 className="mt-3 text-2xl font-bold">This page checked out</h1>
        <p className="mt-2 text-sm text-brand-700">
          The page you were looking for doesn't exist or has moved. Let's get you back on the road.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Go to landing page</Link>
          <Link to="/hotels" className="btn-outline">Browse hotels</Link>
        </div>
      </div>
    </div>
  );
}
