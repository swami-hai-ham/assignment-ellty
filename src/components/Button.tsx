// src/components/ActionButton.tsx
import React from "react";

type Variant = "default" | "variant2" | "pressed";

export default function ActionButton({
  label = "Done",
  initial = "default",
  onClick,
}: {
  label?: string;
  initial?: Variant;
  onClick?: () => void;
}) {
  const [state, setState] = React.useState<Variant>(initial);

  // mouse handlers implement the variant lifecycle:
  // hover -> variant2 (instant)
  // mousedown -> pressed
  // mouseup/click -> briefly show pressed then return to default (or variant2 if still hovered)
  const onMouseEnter = () => setState("variant2");
  const onMouseLeave = () => setState("default");
  const onMouseDown = () => setState("pressed");
  const onMouseUp = () => {
    // brief pressed display then back to variant2 (if hovered) or default
    setState("variant2");
  };

  return (
    <button
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onClick={onClick}
      // fixed size, padding, radius
      className="relative flex items-center justify-center gap-[10px] select-none"
      style={{
        width: 340,
        height: 40,
        borderRadius: 4,
        padding: "10px 20px",
        outline: "none",
        border: "none",
        cursor: "pointer",
      }}
      aria-pressed={state === "pressed"}
    >
      {/* Backgrounds for variants (rendered under text) */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-[4px]"
        style={{
          // default: Figma orange, variant2: slightly darker, pressed: overlay tint
          background:
            state === "default"
              ? "#FFCE22"
              : state === "variant2"
              ? "#FFD84D" // variant2 (instant change on hover)
              : "#FFCE22",
        }}
      />

      {/* Label */}
      <span
        className="relative z-10 font-mont"
        style={{
          color: "#1F2128",
          fontWeight: 400,
          fontSize: 14,
          lineHeight: 1.3, // 130%
          letterSpacing: 0,
        }}
      >
        {label}
      </span>
    </button>
  );
}
