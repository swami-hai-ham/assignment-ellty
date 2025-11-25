import React, { useState } from "react";
import CustomCheckbox from "./Checkbox";

export function CheckboxRow({
  label = "All pages",
  checked = false,
  onClick,
  style,
}: {
  label?: string;
  checked?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  const [interaction, setInteraction] = useState<"idle" | "hover" | "press">("idle");

  // These handlers guarantee only "hover" while mouse is over, "press" when holding, and "idle" otherwise
  const handleMouseEnter = () => setInteraction("hover");
  const handleMouseLeave = () => setInteraction("idle");
  const handleMouseDown = () => setInteraction("press");
  const handleMouseUp = () => setInteraction("hover"); // Stay hover if mouse still over
  const handleBlur = () => setInteraction("idle");

  return (
    <div
      className="flex items-center justify-between bg-white cursor-pointer"
      style={{
        width: "100%",
        height: 42,
        paddingTop: 8,
        paddingBottom: 8,
        paddingLeft: 22,
        paddingRight: 15,
        borderRadius: 8,
        ...style,
      }}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      tabIndex={0}
      onBlur={handleBlur}
    >
      <span
        className="font-mont font-normal text-[#1F2128] text-[15px] select-none"
        style={{ lineHeight: "1.3", letterSpacing: 0 }}
      >
        {label}
      </span>
      <CustomCheckbox
        externalInteraction={interaction}
        checked={checked}
        pointerEvents="none"
      />
    </div>
  );
}
