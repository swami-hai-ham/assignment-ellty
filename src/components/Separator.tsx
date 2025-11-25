import React from "react";

export function LineSeparator({
  color = "#CDCDCD", // Replace with your design token for borders/gray-main
  width = 340,
  thickness = 0.7,
  className = "",
}: {
  color?: string;
  width?: number;
  thickness?: number;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto ${className}`}
      style={{
        width: `${width}px`,
        height: 0,
        borderBottom: `${thickness}px solid ${color}`,
      }}
    />
  );
}
