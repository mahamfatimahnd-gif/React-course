import { useEffect, useRef, useState } from "react";

export default function Card({ title, text, info }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  // open the doors when the card is scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setOpen(true), { threshold: 0.4 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={ref} className={`rounded-2xl p-6 ${open ? "is-open" : ""}`}>
      <h3 className="text-2xl font-bold">{title}</h3>
      {info && <p className="mt-1 text-sm">{info}</p>}
      <p className="mt-3 text-lg leading-relaxed">{text}</p>
      <span className="door door-left" aria-hidden="true" />
      <span className="door door-right" aria-hidden="true" />
    </article>
  );
}