import { links } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-2 text-gray-400"> Pakistan</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="break-all rounded-full border border-white/20 px-4 py-2 hover:border-[#2fbf7a] hover:text-[#2fbf7a]">{label}</a>
        ))}
      </div>
    </section>
  );
}
