import React from "react";
import { FiStar } from '../assets/icons/vander';

const categoryLabels = {
  buying: 'Buying',
  selling: 'Selling',
  investing: 'Investing',
  relocation: 'Relocation',
};

export default function ReviewCard({ review }) {
  return (
    <div className="card border-0 shadow rounded-3 p-4 h-100">
      <div className="card-body p-0">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="d-flex">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className="text-warning me-1" style={{ fill: '#ffc107' }} />
            ))}
          </div>
          {review.category && (
            <span className="badge bg-primary-subtle text-primary rounded-pill">
              {categoryLabels[review.category] || review.category}
            </span>
          )}
        </div>
        <p className="text-muted fst-italic mb-3">&ldquo;{review.quote}&rdquo;</p>
        {review.fullReview && (
          <p className="text-muted small mb-3">{review.fullReview}</p>
        )}
        <div className="d-flex justify-content-between align-items-center">
          {review.name && (
            <span className="text-dark fw-semibold">— {review.name}</span>
          )}
          {review.source && (
            <small className="text-muted">{review.source}</small>
          )}
        </div>
      </div>
    </div>
  );
}
