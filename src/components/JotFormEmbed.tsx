"use client";
import { useEffect, useRef } from "react";

export default function JotFormEmbed({ formId }: { formId: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (typeof e.data !== "string") return;
      const [cmd, value] = e.data.split(":");
      const iframe = iframeRef.current;
      if (!iframe) return;
      if (cmd === "setHeight") iframe.style.height = `${Math.min(Number(value), 110)}px`;
      if (cmd === "reloadPage") window.location.reload();
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id={`JotFormIFrame-${formId}`}
      title="Schedule Service"
      src={`https://form.jotform.com/${formId}`}
      style={{ width: "100%", border: "none", height: "152px", display: "block" }}
      scrolling="no"
      allow="geolocation; microphone; camera; fullscreen"
      allowTransparency={true}
    />
  );
}
