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
    <header className="sticky top-0 z-20 bg-[#F5EFC6]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link to="/" className="text-xl font-bold text-[#4D0E12]">Maham Fatima</Link>
        <div className="flex flex-wrap gap-5 text-sm font-medium">
          {pages.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => (isActive ? "text-[#4D0E12]" : "hover:text-[#4D0E12]")}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
