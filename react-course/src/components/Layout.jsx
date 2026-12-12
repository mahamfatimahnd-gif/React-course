import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-gray-200 antialiased">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
