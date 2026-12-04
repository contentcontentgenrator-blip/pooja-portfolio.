"use client";

// Opens the browser's print dialog, where the visitor can also choose "Save as PDF".
export default function PrintButton() {
  return (
    <button type="button" className="btn btn-line" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
