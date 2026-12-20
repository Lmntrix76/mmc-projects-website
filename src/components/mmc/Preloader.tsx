import { useEffect, useState } from "react";

// Chevron-band preloader — plays once per session.
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("mmc-preload")) return;
    setVisible(true);
    const t1 = setTimeout(() => setFading(true), 1100);
    const t2 = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("mmc-preload", "1");
    }, 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={[
        "fixed inset-0 z-[100] grid place-items-center bg-navy-deep transition-opacity duration-500",
        fading ? "opacity-0 pointer-events-none" : "opacity-100",
      ].join(" ")}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="w-28 flex flex-col gap-1.5 items-center">
          <ChevronBand color="var(--orange)" delay="0s" />
          <ChevronBand color="var(--concrete)" delay="0.18s" />
          <ChevronBand color="var(--orange)" delay="0.36s" />
        </div>
        <div className="text-concrete/70 text-xs tracking-[0.3em] font-medium">MMC PROJECTS</div>
      </div>
    </div>
  );
}

function ChevronBand({ color, delay }: { color: string; delay: string }) {
  return (
    <div
      className="w-full h-4"
      style={{
        background: color,
        clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%, 10px 50%)",
        animation: `bandDraw 0.5s ${delay} cubic-bezier(0.7,0,0.2,1) both`,
      }}
    />
  );
}
