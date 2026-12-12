import { Link } from "react-router-dom";
import Skills from "./Skills";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center gap-10 py-14 text-center md:flex-row md:justify-between md:py-20 md:text-left">
        <div className="max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight text-[#2fbf7a] sm:text-5xl">Flutter & Web Developer</h1>
          <p className="mt-5 text-gray-300">Hi, I’m Maham Fatima, a software engineer who builds mobile apps and responsive websites.</p>
          <p className="mt-3 text-gray-400">I work with Flutter, Firebase,Javascript React and Tailwind CSS.</p>
          <Link to="/contact" className="mt-7 inline-block rounded-md bg-[#2fbf7a] px-6 py-3 font-semibold text-black transition hover:bg-emerald-300">Get in touch</Link>
        </div>
        
        <div className="flex h-64 w-64 shrink-0 items-center justify-center rounded-full border-2 border-[#2fbf7a]/60 bg-gradient-to-br from-teal-900 to-black text-lg text-teal-200 shadow-[0_0_80px_10px_rgba(45,212,191,0.25)] sm:h-72 sm:w-72">Maham Fatima</div>
      </section>

      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </>
  );
}