"use client";

import { useState } from "react";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = "lindbtom@gmail.com"; // Sinun sähköpostisi

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Palautuu normaaliksi 2 sekunnissa
  };

  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <p className="font-medium text-foreground">{email}</p>
      <button
        onClick={handleCopy}
        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50"
      >
        {copied ? "Kopioitu! ✓" : "Kopioi sähköposti"}
      </button>
    </div>
  );
}