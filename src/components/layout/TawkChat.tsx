"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

type TawkApi = {
  customStyle?: {
    zIndex?: number;
    visibility?: {
      desktop?: { position: string; xOffset: number; yOffset: number };
      mobile?: { position: string; xOffset: number; yOffset: number };
    };
  };
  onChatStarted?: () => void;
  onChatEnded?: () => void;
};

type TawkWindow = Window & {
  Tawk_API?: TawkApi;
  Tawk_LoadStart?: Date;
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Tawk.to live chat. Loaded by hand after the page is idle so the third-party
 * script never competes with the hero for bandwidth or the main thread. The
 * widget only mounts when both env vars are present, so local work and preview
 * deploys stay silent until the property is configured.
 *
 * Nothing here shows a phone number: visitors chat in Tawk's widget and replies
 * come from your Tawk inbox.
 */
export function TawkChat() {
  useEffect(() => {
    const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
    if (!propertyId) return;
    const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "default";

    const w = window as TawkWindow;
    let cancelled = false;
    let idleId = 0;

    const inject = () => {
      if (cancelled) return;
      // Guard against StrictMode double-effects and re-mounts.
      if (document.getElementById("tawk-embed")) return;

      const api = (w.Tawk_API = w.Tawk_API || {});
      w.Tawk_LoadStart = new Date();

      api.onChatStarted = () => track("chat_started");
      api.onChatEnded = () => track("chat_ended");

      // Sit above the sticky "Book a free audit" button (bottom-right).
      // Position can also be changed in the Tawk dashboard.
      api.customStyle = {
        visibility: {
          desktop: { position: "br", xOffset: 24, yOffset: 92 },
          mobile: { position: "br", xOffset: 16, yOffset: 88 },
        },
      };

      const script = document.createElement("script");
      script.id = "tawk-embed";
      script.async = true;
      script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
      script.charset = "UTF-8";
      script.crossOrigin = "*";
      document.head.appendChild(script);
    };

    // Wait for the browser to be idle after load (~3.5s worst case).
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(inject, { timeout: 3500 });
    } else {
      idleId = window.setTimeout(inject, 2500);
    }

    return () => {
      cancelled = true;
      if (typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, []);

  return null;
}
