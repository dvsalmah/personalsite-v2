import { useEffect, useState } from "react";
import { TOP_RIGHT } from "@/lib/data/minimal-chrome.data";

const TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: TOP_RIGHT.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export function useJakartaTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    if (window.innerWidth < 1024) return;

    const updateTime = () => {
      setTime(TIME_FORMATTER.format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

