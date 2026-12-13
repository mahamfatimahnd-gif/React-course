import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
const dots = {
  backgroundColor: "#F5EFC6",
  backgroundImage: "radial-gradient(rgba(74, 46, 39, 0.18) 1.5px, transparent 1.5px)",
  backgroundSize: "24px 24px",
};


export default function Layout() {
  return (
    <div style={dots} className="flex min-h-screen flex-col text-[#231815] antialiased">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}