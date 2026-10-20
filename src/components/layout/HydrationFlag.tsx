"use client";

import { useEffect } from "react";

/**
 * Apaga la red de seguridad de globals.css (reveal-fallback) cuando el JS
 * hidrata a tiempo. Si hidrata tarde, no marca nada: el contenido ya se mostró
 * por CSS y volver a ocultarlo haría parpadear la página.
 */
export default function HydrationFlag() {
  useEffect(() => {
    if (performance.now() < 2400) {
      document.documentElement.dataset.hydrated = "";
    }
  }, []);
  return null;
}
