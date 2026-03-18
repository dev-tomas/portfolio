"use client";

import { useState } from "react";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = "lindbtom@gmail.com"; // Sinun sähköpostisi

  const handleCopy = async () => {
    // 1. Yritetään modernia tapaa (Toimii livenä netissä HTTPS:llä)
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      // 2. Jos turva estää (esim. lähiverkossa testatessa), käytetään vanhaa kikkaa
      const textArea = document.createElement("textarea");
      textArea.value = email;
      // Piilotetaan tekstikenttä ruudulta
      textArea.style.position = "absolute";
      textArea.style.left = "-999999px";
      document.body.prepend(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
      } catch (error) {
        console.error("Kopiointi epäonnistui", error);
      } finally {
        textArea.remove();
      }
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <p className="font-medium text-foreground">{email}</p>
      <button
        onClick={handleCopy}
        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50"
      >
        {copied ? "Kopioitu! ✓" : "Kopioi osoite"}
      </button>
    </div>
  );
}