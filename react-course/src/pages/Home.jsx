import Character from "../components/Character";
import Skills from "./Skills";
import Projects from "./Projects";
import Resume from "./Resume";
import Contact from "./Contact";
import { links } from "../data/portfolio";

function Word({ text, start }) {
  return (
    <span className="flex">
      {[...text].map((letter, i) => (
        <span key={i} className="animate__animated animate__bounceInDown inline-block" style={{ animationDelay: `${(start + i) * 0.1}s` }}>{letter}</span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Character />
      <section className="py-10 text-center">
        <p className="animate__animated animate__fadeInUp text-2xl font-bold text-[#4D0E12]">2026</p>
        <p className="animate__animated animate__fadeInUp tracking-[0.4em] text-[#4A2E27]">MAHAM FATIMA</p>

        <h1 aria-label="Portfolio" className="mt-4 flex items-center justify-center text-[clamp(2.2rem,9.5vw,7rem)] font-bold leading-none text-[#4D0E12]">
          <Word text="PORT" start={0} />
          <span id="character-slot" className="mx-1 block aspect-12/23] w-[clamp(4rem,18vw,13rem)]" />
          <Word text="FOLIO" start={4} />
        </h1>

        <div className="animate__animated animate__fadeInUp mt-10 flex flex-col items-center gap-6 md:flex-row md:justify-between md:text-left" style={{ animationDelay: "1.2s" }}>
          <p className="max-w-xs text-lg text-[#4A2E27]">Software Engineer building Flutter apps and responsive websites.</p>
          <ul className="space-y-1">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block break-all text-[#4D0E12] transition hover:translate-x-1 hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ribbon" aria-hidden="true"><div><span>✦ Flutter ✦ Firebase ✦ React ✦ Tailwind CSS ✦ UI/UX Design ✦ Dart ✦ Flutter ✦ Firebase ✦ React ✦ Tailwind CSS ✦ UI/UX Design ✦ Dart </span><span>✦ Flutter ✦ Firebase ✦ React ✦ Tailwind CSS ✦ UI/UX Design ✦ Dart ✦ Flutter ✦ Firebase ✦ React ✦ Tailwind CSS ✦ UI/UX Design ✦ Dart </span></div></div>
      </section>

      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </>
  );
}
