import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validation";

export default function Login() {
  useDocumentTitle("Log in");
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const onChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const result = await login(values);
    if (result.success) navigate(redirectTo, { replace: true });
    else setFormError(result.message || "Unable to log in.");
  };

  return (
    <div className="container-page grid gap-10 py-14 lg:grid-cols-2">
      <div className="hidden overflow-hidden rounded-3xl lg:block">
        <img
          src="https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=1000&q=80"
          alt="Hotel room with mountain view"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mx-auto w-full max-w-md">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-brand-700">Log in to manage bookings, wishlist and notifications.</p>

        <form onSubmit={onSubmit} noValidate className="card mt-6 space-y-4 p-6">
          <ErrorMessage message={formError} />

          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} className="field" placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" value={values.password} onChange={onChange} className="field" placeholder="••••••••" />
            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Logging in…" : "Log in"}
          </button>

          <p className="text-center text-sm text-brand-700">
            New to StayPK?{" "}
            <Link to="/register" className="font-semibold text-brand-600 hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
