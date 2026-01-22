import React from "react";

export default function SectionWrapper({
  children,
  className = "",
  containerClass = "container",
  spacing = "default", // "default" | "tight" | "none"
  background = "white" // "white" | "light" | "dark"
}) {
  const spacingClasses = {
    default: "mt-100 mt-60",
    tight: "mt-4 mt-sm-0 pt-4",
    none: "",
  };

  const backgroundClasses = {
    white: "",
    light: "bg-light",
    dark: "bg-dark",
  };

  return (
    <div className={`${containerClass} ${spacingClasses[spacing]} ${backgroundClasses[background]} ${className}`}>
      {children}
    </div>
  );
}
