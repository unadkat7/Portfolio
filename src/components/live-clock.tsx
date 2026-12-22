"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      setNow(new Date());
      // Read the real clock every tick, including after tab suspension.
      timer = setTimeout(update, 1000 - (Date.now() % 1000));
    };
    update();
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const time = now
    ?.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();

  return (
    <time
      className="banner-clock"
      dateTime={now?.toISOString()}
      aria-label={`Current India time: ${time ?? "loading"} IST`}
    >
      {time ?? "--:--:--"} <span>IST</span>
    </time>
  );
}
