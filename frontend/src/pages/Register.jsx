import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useAuth } from "../context/AuthContext";
import { validateRegister } from "../utils/validation";

const INITIAL = { name: "", email: "", phone: "", password: "", confirmPassword: "" };

export default function Register() {
  useDocumentTitle("Create account");
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const onChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const { confirmPassword, ...payload } = values;
    const result = await register(payload);
    if (result.success) navigate(result.requiresLogin ? "/login" : "/dashboard", { replace: true });
    else setFormError(result.message || "Unable to create your account.");
  };

  const fields = [
    { name: "name", label: "Full name", type: "text", placeholder: "Ayesha Khan", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "+92 300 1234567", autoComplete: "tel" },
    { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters", autoComplete: "new-password" },
    { name: "confirmPassword", label: "Confirm password", type: "password", placeholder: "Repeat password", autoComplete: "new-password" },
  ];

  return (
    <div className="container-page py-14">
      <div className="mx-auto w-full max-w-lg">
        <h1 className="text-3xl font-bold">Create your StayPK account</h1>
        <p className="mt-2 text-sm text-brand-700">Save hotels, book faster and track every trip in one place.</p>

        <form onSubmit={onSubmit} noValidate className="card mt-6 space-y-4 p-6">
          <ErrorMessage message={formError} />
          {fields.map((field) => (
            <div key={field.name}>
              <label className="label" htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                value={values[field.name]}
                onChange={onChange}
                className="field"
              />
              {errors[field.name] && <p className="mt-1 text-xs text-red-600">{errors[field.name]}</p>}
            </div>
          ))}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account…" : "Create account"}
          </button>

          <p className="text-center text-sm text-brand-700">
            Already registered?{" "}
            <Link to="/login" className="font-semibold text-brand-600 hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
