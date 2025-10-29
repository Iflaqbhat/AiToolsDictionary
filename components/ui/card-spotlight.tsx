"use client";

import React from "react";

type CardSpotlightProps = {
  children?: React.ReactNode;
  radius?: number;
  color?: string;
  className?: string;
};

export function CardSpotlight({
  children,
  radius = 240,
  color = "rgba(255,255,255,0.08)",
  className = "",
}: CardSpotlightProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e: MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--sx", `${x}px`);
      el.style.setProperty("--sy", `${y}px`);
    }

    function onLeave() {
      if (!el) return;
      el.style.setProperty("--sx", `-9999px`);
      el.style.setProperty("--sy", `-9999px`);
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const overlayStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    background: `radial-gradient(circle at var(--sx, -9999px) var(--sy, -9999px), ${color} 0px, transparent ${radius}px)`,
    transition: "background 0.05s linear",
    borderRadius: "inherit",
    mixBlendMode: "screen",
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: 12 }}
    >
      {children}
      <div style={overlayStyle} aria-hidden />
    </div>
  );
}

export default CardSpotlight;
