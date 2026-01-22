'use client';
import React from "react";

const categories = [
  { key: 'all', label: 'All Reviews' },
  { key: 'buying', label: 'Buying a Home' },
  { key: 'selling', label: 'Selling a Home' },
  { key: 'investing', label: 'Investing & Commercial' },
  { key: 'relocation', label: 'Relocation' },
];

export default function ReviewsFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-2">
      {categories.map((cat) => (
        <button
          key={cat.key}
          className={`btn btn-pills ${activeFilter === cat.key ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => onFilterChange(cat.key)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
