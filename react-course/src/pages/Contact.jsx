import { links } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-2 text-[#4A2E27]"> Pakistan</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="break-all rounded-full border border-[#4D0E12]/30 px-4 py-2 hover:border-[#4D0E12] hover:text-[#4D0E12]">{label}</a>
        ))}
      </div>
    </section>
  );
}
