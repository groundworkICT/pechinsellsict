import React from "react";

export default function PageHero({
  eyebrow,
  headline,
  subheadline,
  backgroundImage = '/images/bg/03.jpg',
  centered = true
}) {
  return (
    <>
      <section
        className="bg-half-170 d-table w-100"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      >
        <div className="bg-overlay bg-gradient-overlay-2"></div>
        <div className="container">
          <div className="row mt-5 justify-content-center">
            <div className="col-12">
              <div className={`title-heading ${centered ? 'text-center' : ''}`}>
                {eyebrow && (
                  <p className="text-white-50 para-desc mx-auto mb-0">{eyebrow}</p>
                )}
                <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark">
                  {headline}
                </h5>
                {subheadline && (
                  <p className="text-white-50 para-desc mx-auto mt-3">{subheadline}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="position-relative">
        <div className="shape overflow-hidden text-white">
          <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
          </svg>
        </div>
      </div>
    </>
  );
}
