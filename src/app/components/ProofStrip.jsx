import React from "react";
import Link from "next/link";
import { FiStar } from '../assets/icons/vander';

export default function ProofStrip({
  title = "What Clients Say",
  subtitle,
  quotes,
  showReadMore = true,
  readMoreHref = "/reviews"
}) {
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

      <div className="row g-4 justify-content-center">
        {quotes.map((quote, index) => (
          <div className="col-lg-4 col-md-6" key={index}>
            <div className="card border-0 shadow rounded-3 p-4 h-100">
              <div className="card-body p-0">
                <div className="d-flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="text-warning me-1" style={{ fill: '#ffc107' }} />
                  ))}
                </div>
                <p className="text-muted fst-italic mb-0">&ldquo;{quote.quote}&rdquo;</p>
                {quote.author && (
                  <p className="text-dark fw-semibold mt-3 mb-0">— {quote.author}</p>
                )}
                {quote.context && (
                  <small className="text-muted">{quote.context}</small>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showReadMore && (
        <div className="row mt-4">
          <div className="col-12 text-center">
            <Link href={readMoreHref} className="text-primary">
              Read more client experiences →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
