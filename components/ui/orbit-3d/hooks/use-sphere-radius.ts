import { useEffect, useState } from "react";
import { MIN_R, MAX_R } from "../constants";

export function useSphereRadius(containerRef: React.RefObject<HTMLElement | null>) {
  const [radius, setRadius] = useState(MAX_R);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const next = Math.max(MIN_R, Math.min(MAX_R, Math.round(el.clientWidth * 0.5)));
      setRadius(next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);

  return radius;
}
