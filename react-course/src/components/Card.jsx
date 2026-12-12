export default function Card({ title, text, info }) {
  return (
    <article className="rounded-xl border border-white/10 bg-[#121614] p-6 transition hover:border-[#2fbf7a]">
      <h3 className="font-semibold text-[#2fbf7a]">{title}</h3>
      {info && <p className="mt-1 text-xs text-gray-400">{info}</p>}
      <p className="mt-3 text-sm leading-relaxed text-gray-300">{text}</p>
    </article>
  );
}
