"use client";
import { useEffect, useRef } from "react";

export default function JotFormEmbed({ formId }: { formId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const script = document.createElement("script");
    script.src = `https://form.jotform.com/jsform/${formId}`;
    script.type = "text/javascript";
    container.appendChild(script);
    return () => {
      if (container.contains(script)) container.removeChild(script);
    };
  }, [formId]);

  return <div ref={ref} />;
}
