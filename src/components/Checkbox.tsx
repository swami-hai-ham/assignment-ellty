import React, { type JSX } from "react";

type Variant =
  | "default"
  | "hover"
  | "press"
  | "checked"
  | "checked-hover"
  | "checked-press";

const CheckSVG = ({ color }: { color: string }) => (
  <svg
    width="17"
    height="12"
    viewBox="0 0 18 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.5 7.1L6.53451 12.4672C6.55497 12.4854 6.58626 12.4837 6.6047 12.4635L17.5 0.5"
      stroke={color}
      strokeLinecap="round"
    />
  </svg>
);

const VARIANT_MAP: Record<
  Variant,
  { bg: string; border: string; svg: JSX.Element | null }
> = {
  default: { bg: "bg-white", border: "border border-[#CDCDCD]", svg: null },
  hover: { bg: "bg-white", border: "border border-[#BDBDBD]", svg: <CheckSVG color="#E3E3E3" /> },
  press: { bg: "bg-white", border: "border border-[#BDBDBD]", svg: <CheckSVG color="#E3E3E3" /> },
  checked: { bg: "bg-[#2469F6]", border: "", svg: <CheckSVG color="#fff" /> },
  "checked-hover": { bg: "bg-[#5087F8]", border: "", svg: <CheckSVG color="#fff" /> },
  "checked-press": { bg: "bg-[#5087F8]", border: "", svg: <CheckSVG color="#fff" /> },
};

export default function CustomCheckbox({
  externalInteraction,
  checked,
  pointerEvents = "none", // disables direct button clicks/focus
}: {
  externalInteraction?: "idle" | "hover" | "press";
  checked?: boolean;
  pointerEvents?: React.CSSProperties['pointerEvents'];
}) {
  // Only uses internal state if unchecked props
  const [innerChecked] = React.useState(false);
  const [interaction] = React.useState<"idle" | "hover" | "press">("idle");

  const useChecked = checked !== undefined ? checked : innerChecked;
  const useInteraction = externalInteraction ?? interaction;

  let variant: Variant;
  if (!useChecked) {
    if (useInteraction === "idle") variant = "default";
    else if (useInteraction === "hover") variant = "hover";
    else variant = "press";
  } else {
    if (useInteraction === "idle") variant = "checked";
    else if (useInteraction === "hover") variant = "checked-hover";
    else variant = "checked-press";
  }

  const styles = VARIANT_MAP[variant];

  return (
    <button
      type="button"
      aria-checked={useChecked}
      role="checkbox"
      tabIndex={-1} // removes tab from button, only row container is tab-focusable
      style={{ pointerEvents }}
      className={`
        ${styles.bg} ${styles.border}
        w-[25px] h-[25px] rounded-md
        flex items-center justify-center
        transition-colors
      `}
      // No pointer/focus events, only renders visual
    >
      {styles.svg}
    </button>
  );
}
