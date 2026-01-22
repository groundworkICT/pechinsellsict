'use client';
import React, { useState } from "react";
import { FiChevronDown } from '../assets/icons/vander';

export default function FAQAccordion({
  title,
  subtitle,
  items
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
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

      <div className="row justify-content-center">
        <div className="col-lg-9">
          <div className="accordion" id="faqAccordion">
            {items.map((item, index) => (
              <div className="accordion-item border rounded-3 mb-2" key={index}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${openIndex !== index ? 'collapsed' : ''} bg-transparent shadow-none`}
                    type="button"
                    onClick={() => toggleItem(index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="fw-semibold">{item.question}</span>
                    <FiChevronDown
                      className="ms-auto"
                      style={{
                        transition: 'transform 0.2s',
                        transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}
                    />
                  </button>
                </h2>
                <div
                  className={`accordion-collapse ${openIndex === index ? 'show' : 'collapse'}`}
                >
                  <div className="accordion-body text-muted">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
