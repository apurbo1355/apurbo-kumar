"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-[#1a1a1a]/25 bg-[#fffdf8] px-3.5 py-1 text-[13px] text-[#333] transition-colors hover:border-[#1a1a1a]/50 hover:text-[#1a1a1a]"
    >
      Save as PDF
    </button>
  );
}
