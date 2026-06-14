type MockupNoteProps = {
  variant?: "banner" | "inline" | "compact";
  className?: string;
};

export default function MockupNote({
  variant = "inline",
  className = "",
}: MockupNoteProps) {
  if (variant === "banner") {
    return (
      <p
        className={`border-b border-amber-200/80 bg-amber-50 px-4 py-1.5 text-center text-[11px] leading-snug text-amber-950 md:text-xs ${className}`}
        role="note"
      >
        <span className="font-semibold">Mockup demo.</span> This is a design
        preview only — forms, chat, booking, and most buttons are not fully
        functional yet.
      </p>
    );
  }

  if (variant === "compact") {
    return (
      <p
        className={`text-[11px] leading-snug text-amber-800/90 md:text-xs ${className}`}
        role="note"
      >
        Preview only · not functional
      </p>
    );
  }

  return (
    <p
      className={`rounded-lg border border-amber-200/80 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 ${className}`}
      role="note"
    >
      <span className="font-semibold">Mockup note:</span> This section is for
      demonstration. It is not connected to live email, booking, or chat yet.
    </p>
  );
}
