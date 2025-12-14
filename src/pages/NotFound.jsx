import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="p-6 space-y-3">
      <h1 className="text-2xl font-semibold">404</h1>
      <p className="text-slate-300">Page not found.</p>
      <Link className="underline text-slate-200" to="/">
        Go back home
      </Link>
    </div>
  );
}
