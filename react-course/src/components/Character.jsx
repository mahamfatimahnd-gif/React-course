import { useEffect, useRef } from "react";

export default function Character() {
  const ref = useRef(null);

  // click her for a random dance and some confetti
  const party = (event) => {
    const button = event.currentTarget;
    const moves = ["animate__tada", "animate__jello", "animate__flip", "animate__rubberBand"];
    button.classList.remove(...moves);
    void button.offsetWidth; // restarts the animation
    button.classList.add("animate__animated", moves[Math.floor(Math.random() * moves.length)]);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 16; i++) {
      const bit = document.createElement("span");
      bit.textContent = ["✨", "💻", "🎉", "💙", "</>"][i % 5];
      bit.style.cssText = `position:fixed;left:${event.clientX}px;top:${event.clientY}px;pointer-events:none;z-index:40;color:#4D0E12`;
      document.body.appendChild(bit);
      const angle = (i / 16) * Math.PI * 2;
      const move = `translate(${Math.cos(angle) * 110}px, ${Math.sin(angle) * 110}px) rotate(360deg)`;
      bit.animate([{ transform: "none", opacity: 1 }, { transform: move, opacity: 0 }], { duration: 900, easing: "ease-out" }).onfinish = () => bit.remove();
    }
  };

  // she starts inside the title, then glides down the right side as you scroll
  useEffect(() => {
    const el = ref.current;
    const slot = document.getElementById("character-slot");
    const update = () => {
      const start = slot.getBoundingClientRect();
      const move = Math.min(window.scrollY / (window.innerHeight * 0.6), 1); // leaves the title
      const page = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1); // whole page
      const endW = window.innerWidth < 768 ? 56 : 110;
      // zigzag: right, left, right, left, right
      const right = document.documentElement.clientWidth - endW - 8;
      const endX = 8 + (right - 8) * (0.5 + 0.5 * Math.cos(page * Math.PI * 4));
      const endY = 60 + page * (window.innerHeight - endW * 1.92 - 110);
      const startY = start.top + window.scrollY;

      el.style.width = `${start.width + (endW - start.width) * move}px`;
      el.style.left = `${start.left + (endX - start.left) * move}px`;
      el.style.top = `${startY + (endY - startY) * move}px`;

      // lean towards the direction she is moving, and change expression
      el.style.transform = `rotate(${-Math.sin(page * Math.PI * 4) * 14 * move}deg)`;
      el.dataset.side = move < 0.5 ? "middle" : endX > right / 2 ? "right" : "left";
      el.dataset.face = move < 0.5 ? 0 : Math.min(Math.floor(page * 4), 3);
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed z-10">
      <p className="bubble rounded-full bg-[#4D0E12] px-3 py-1 text-xs text-[#F5EFC6]"><span className="face face0">Hi! Scroll with me</span><span className="face face1">Psst, I build Flutter apps</span><span className="face face2">Whoa, look at those projects!</span><span className="face face3">Let’s work together!</span></p>
      <div className="animate__animated animate__fadeInDownBig animate__slower">
        <div className="hovering">
        <button type="button" onClick={party} aria-label="Make her dance" className="pointer-events-auto block w-full cursor-pointer">
<svg viewBox="0 0 120 230" className="w-full" role="img" aria-label="Cartoon software engineer holding a laptop">
        <path d="M49 172 L47 214 M71 172 L73 214" stroke="#4A2E27" strokeWidth="13" strokeLinecap="round"/>
        <path d="M47 219 h-9 M73 219 h9" stroke="#231815" strokeWidth="9" strokeLinecap="round"/>
        <path d="M42 112 Q60 102 78 112 L83 176 L37 176 Z" fill="#4D0E12"/>
        <circle cx="60" cy="72" r="33" fill="#231815"/>
        <circle cx="60" cy="78" r="25" fill="#E8B995"/>
        <path d="M36 76 Q40 46 66 50 Q86 55 85 76 Q66 72 58 58 Q52 72 36 76 Z" fill="#231815"/>
        <path d="M30 76 Q30 34 60 34 Q90 34 90 76" fill="none" stroke="#A5BCD6" strokeWidth="5"/>
        <rect x="24" y="70" width="11" height="20" rx="5" fill="#A5BCD6"/>
        <rect x="85" y="70" width="11" height="20" rx="5" fill="#A5BCD6"/>
        <g fill="none" stroke="#4A2E27" strokeWidth="2"><circle cx="50" cy="80" r="8"/><circle cx="70" cy="80" r="8"/><path d="M58 80 h4"/></g>
        <g className="face face0"><circle cx="50" cy="80" r="2.5" fill="#231815"/><circle cx="70" cy="80" r="2.5" fill="#231815"/><path d="M53 93 Q60 98 67 93" fill="none" stroke="#4D0E12" strokeWidth="2" strokeLinecap="round"/></g>
<g className="face face1"><circle cx="50" cy="80" r="2.5" fill="#231815"/><path d="M66 81 Q70 77 74 81" fill="none" stroke="#231815" strokeWidth="2.5" strokeLinecap="round"/><path d="M53 92 Q60 101 67 92" fill="none" stroke="#4D0E12" strokeWidth="2" strokeLinecap="round"/></g>
<g className="face face2"><circle cx="50" cy="80" r="2.5" fill="#231815"/><circle cx="70" cy="80" r="2.5" fill="#231815"/><circle cx="60" cy="95" r="4" fill="#4D0E12"/></g>
<g className="face face3"><path d="M46 81 Q50 76 54 81 M66 81 Q70 76 74 81" fill="none" stroke="#231815" strokeWidth="2.5" strokeLinecap="round"/><path d="M51 91 Q60 106 69 91 Z" fill="#4D0E12"/></g>
        <path d="M43 118 Q22 140 30 158 M77 118 Q98 140 90 158" fill="none" stroke="#4D0E12" strokeWidth="11" strokeLinecap="round"/>
        <rect x="31" y="125" width="58" height="38" rx="4" fill="#A5BCD6" stroke="#231815" strokeWidth="2"/>
        <path d="M53 137 l-7 7 7 7 M67 137 l7 7 -7 7 M63 135 l-6 18" fill="none" stroke="#4D0E12" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="26" y="162" width="68" height="6" rx="3" fill="#231815"/>
        <circle cx="30" cy="158" r="5.5" fill="#E8B995"/><circle cx="90" cy="158" r="5.5" fill="#E8B995"/>
        </svg>
</button>
        </div>
      </div>
    </div>
  );
}
