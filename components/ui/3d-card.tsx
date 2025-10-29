"use client";

import React from "react";

export const CardContainer: React.FC<
  React.PropsWithChildren<{ className?: string }>
> = ({ children, className = "" }) => {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e: MouseEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width - 0.5) * 2; // -1..1
      const py = (y / rect.height - 0.5) * 2; // -1..1
      const rx = -py * 8; // rotateX degrees
      const ry = px * 8; // rotateY degrees
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
    }

    function onLeave() {
      if (!el) return;
      el.style.setProperty("--rx", `0deg`);
      el.style.setProperty("--ry", `0deg`);
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ perspective: 1200 }}
      className={`-webkit-perspective-1200 ${className}`}
    >
      {children}
    </div>
  );
};

export const CardBody: React.FC<
  React.PropsWithChildren<{ className?: string }>
> = ({ children, className = "" }) => {
  // Use CSS vars --rx and --ry set on the container to rotate the card in 3D
  return (
    <div
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 0.35s ease",
        transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        willChange: "transform",
      }}
      className={`card-body ${className}`}
    >
      {children}
    </div>
  );
};

export const CardItem: React.FC<
  React.PropsWithChildren<{
    as?: React.ElementType;
    translateZ?: number;
    className?: string;
  }>
> = ({ as: Comp = "div", translateZ = 0, children, className = "" }) => {
  const style: React.CSSProperties = {
    transform: translateZ ? `translateZ(${translateZ}px)` : undefined,
    transformStyle: "preserve-3d",
    backfaceVisibility: "hidden",
    willChange: "transform",
  };

  return (
    <Comp className={`${className} card-item`} style={style}>
      {children}
    </Comp>
  );
};

export default CardContainer;
