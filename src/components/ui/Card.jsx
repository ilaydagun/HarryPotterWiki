import { Link } from "react-router-dom";

export default function Card({ to, title, description, badge }) {
  const cardClasses =
    "block rounded-xl p-6 bg-slate-900 border border-slate-800 transition-all duration-200 hover:bg-slate-800 hover:border-yellow-500 shadow-lg hover:shadow-xl flex flex-col justify-between h-full text-left";

  return (
    <Link to={to} className={cardClasses}>
      <div>
        <h3 className="text-xl font-semibold text-yellow-100 mb-2">{title}</h3>
        <p className="text-slate-400 text-sm line-clamp-3">{description}</p>
      </div>
      {badge && (
        <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-yellow-300 border border-yellow-800 mt-4 self-start">
          {badge}
        </span>
      )}
    </Link>
  );
}
