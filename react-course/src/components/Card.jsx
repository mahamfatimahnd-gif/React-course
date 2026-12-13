import { useEffect, useRef, useState } from "react";

export default function Card({ title, text, info }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  // slide the card in when it is scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShow(true), { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={ref} className={`rounded-2xl border-2 border-[#4D0E12]/20 bg-[#A5BCD6] p-6 transition hover:border-[#4D0E12] hover:shadow-lg ${show ? "animate__animated animate__fadeInUp" : "opacity-0"}`}>
      <h3 className="font-bold text-[#4D0E12]">{title}</h3>
      {info && <p className="mt-1 text-xs text-[#4A2E27]">{info}</p>}
      <p className="mt-3 text-sm leading-relaxed text-[#4A2E27]">{text}</p>
    </article>
  );
}
