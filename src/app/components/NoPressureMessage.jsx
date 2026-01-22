import React from "react";

export default function NoPressureMessage({
  title = "What happens next:",
  steps = [
    "We talk through your goals and questions",
    "We share perspective and options",
    "You decide whether working together feels right"
  ],
  footer = "No obligation. No rushed decisions."
}) {
  return (
    <div className="card border-0 shadow rounded-3 p-4">
      <div className="card-body">
        {title && <h6 className="fw-semibold mb-3">{title}</h6>}
        <ul className="list-unstyled mb-3">
          {steps.map((step, index) => (
            <li key={index} className="d-flex align-items-start mb-2">
              <span className="badge bg-primary-subtle text-primary rounded-circle me-2" style={{ minWidth: '24px', height: '24px', lineHeight: '24px', textAlign: 'center' }}>
                {index + 1}
              </span>
              <span className="text-muted">{step}</span>
            </li>
          ))}
        </ul>
        {footer && (
          <p className="text-muted small mb-0 fst-italic">{footer}</p>
        )}
      </div>
    </div>
  );
}
