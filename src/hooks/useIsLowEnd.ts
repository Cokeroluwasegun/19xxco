"use client";

import { useEffect, useState } from "react";

type NavigatorWithHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

/**
 * Conservative low-end detection: touch-first, narrow, few cores, low memory
 * or Save-Data. When true we skip WebGL entirely and show the static world.
 */
export function useIsLowEnd() {
  const [lowEnd, setLowEnd] = useState(true);

  useEffect(() => {
    const nav = navigator as NavigatorWithHints;
    const cores = nav.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;
    const saveData = nav.connection?.saveData === true;
    const slowNetwork = /2g/.test(nav.connection?.effectiveType ?? "");
    const narrow = window.matchMedia("(max-width: 640px)").matches;

    setLowEnd(saveData || slowNetwork || cores <= 2 || memory <= 2 || (narrow && cores <= 4));
  }, []);

  return lowEnd;
}
