"use client";

import { useEffect, useRef } from "react";

export default function OpenAnandRasa() {
  const opened = useRef(false);

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    window.open("https://anandrasa.com", "_blank", "noopener,noreferrer");
  }, []);

  return null;
}
