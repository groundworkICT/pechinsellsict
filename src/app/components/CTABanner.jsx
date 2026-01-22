import React from "react";
import Link from "next/link";

export default function CTABanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  ctaVariant = "primary",
  noPressureMessage,
  centered = true
}) {
  const buttonClasses = {
    primary: "btn btn-pills btn-primary",
    secondary: "btn btn-pills btn-secondary",
    outline: "btn btn-pills btn-outline-primary",
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12">
        <div className={`section-title ${centered ? 'text-center' : ''}`}>
          <h4 className="title mb-3">{title}</h4>
          {subtitle && (
            <p className="text-muted para-desc mb-0 mx-auto">{subtitle}</p>
          )}
          <div className="mt-4 pt-2">
            <Link href={ctaHref} className={buttonClasses[ctaVariant]}>
              {ctaLabel}
            </Link>
          </div>
          {noPressureMessage && (
            <p className="text-muted small mt-3 mb-0">{noPressureMessage}</p>
          )}
        </div>
      </div>
    </div>
  );
}
