import React from "react";

export default function ProcessSteps({
  title,
  subtitle,
  steps,
  columns = 4 // 3, 4, or 5
}) {
  const colClass = {
    3: "col-md-4",
    4: "col-lg-3 col-md-6",
    5: "col-lg col-md-4 col-sm-6",
  };

  return (
    <>
      {(title || subtitle) && (
        <div className="row justify-content-center">
          <div className="col">
            <div className="section-title text-center mb-4 pb-2">
              {title && <h4 className="title mb-3">{title}</h4>}
              {subtitle && (
                <p className="text-muted para-desc mb-0 mx-auto">{subtitle}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="row g-4 mt-0">
        {steps.map((step, index) => (
          <div className={colClass[columns] || "col-md-3"} key={index}>
            <div className="card features feature-primary border-0 p-4 py-5 rounded-3 shadow position-relative h-100" style={{ overflow: 'visible' }}>
              <span
                className="icon-color position-absolute"
                style={{
                  top: '10px',
                  right: '15px',
                  fontSize: '4rem',
                  fontWeight: '700',
                  opacity: 0.1,
                  lineHeight: 1
                }}
              >
                {step.number || index + 1}
              </span>
              <div className="card-body p-0 position-relative" style={{ zIndex: 1 }}>
                <div className="d-flex align-items-center mb-3">
                  <div
                    className="bg-primary rounded-circle me-3 text-white d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: '36px',
                      height: '36px',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}
                  >
                    {step.number || index + 1}
                  </div>
                  <h5 className="mb-0 fw-semibold">{step.title}</h5>
                </div>
                <p className="text-muted mb-0">{step.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
