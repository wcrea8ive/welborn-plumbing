"use client";
import { useEffect, useRef } from "react";

export default function JotFormScript({ formId }: { formId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = `https://form.jotform.com/jsform/${formId}`;
    el.appendChild(script);
    return () => {
      if (el.contains(script)) el.removeChild(script);
    };
  }, [formId]);

  return <div ref={ref} />;
}
