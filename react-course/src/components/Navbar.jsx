import { Link, NavLink } from "react-router-dom";

const pages = [
  ["Home", "/"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link to="/" className="text-xl font-bold text-[#2fbf7a]">Maham Fatima</Link>
        <div className="flex flex-wrap gap-5 text-sm font-medium">
          {pages.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => (isActive ? "text-[#2fbf7a]" : "hover:text-[#2fbf7a]")}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
