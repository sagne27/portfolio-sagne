"use client";

import { useState } from "react";

export default function CopyMail({
  email,
  label,
  copied,
  className = "btn btn-link",
}: {
  email: string;
  label: string;
  copied: string;
  className?: string;
}) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage(`${copied} ${email}`);
    } catch {
      setMessage(email);
    }
    setTimeout(() => setMessage(""), 2200);
  };

  return (
    <>
      <button type="button" onClick={copy} className={className}>
        {label}
      </button>
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-7 left-1/2 z-[80] -translate-x-1/2 rounded-[10px] bg-text px-4.5 py-2.5 text-[0.9rem] font-medium text-bg transition duration-250 ${
          message ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        {message}
      </div>
    </>
  );
}
