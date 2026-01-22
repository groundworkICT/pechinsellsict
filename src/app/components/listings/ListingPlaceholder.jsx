import React from "react";
import Link from "next/link";
import { FiSearch, FiHome, FiMapPin } from '../../assets/icons/vander';

export default function ListingPlaceholder({
  title = "Listings & Market Search",
  subtitle = "If you'd like to explore what's currently available, you can browse listings and market data below at your own pace.",
  message = "Listing search coming soon. In the meantime, reach out and we can send you current options that match your criteria.",
  ctaLabel = "Contact Us About Listings",
  ctaHref = "/contact"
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

      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Placeholder Search Bar (Disabled) */}
          <div className="card border-0 shadow rounded-3 p-4 mb-4">
            <div className="row g-3 align-items-center opacity-50">
              <div className="col-md-4">
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0">
                    <FiMapPin className="text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0"
                    placeholder="City, ZIP, or Address"
                    disabled
                  />
                </div>
              </div>
              <div className="col-md-3">
                <select className="form-select" disabled>
                  <option>Property Type</option>
                </select>
              </div>
              <div className="col-md-3">
                <select className="form-select" disabled>
                  <option>Price Range</option>
                </select>
              </div>
              <div className="col-md-2">
                <button className="btn btn-primary w-100" disabled>
                  <FiSearch className="me-1" /> Search
                </button>
              </div>
            </div>
          </div>

          {/* Placeholder Grid */}
          <div className="row g-4">
            {[1, 2, 3].map((i) => (
              <div className="col-lg-4 col-md-6" key={i}>
                <div className="card border-0 shadow rounded-3 overflow-hidden position-relative">
                  <div
                    className="bg-light d-flex align-items-center justify-content-center"
                    style={{ height: '200px' }}
                  >
                    <FiHome className="text-muted opacity-25" style={{ width: '48px', height: '48px' }} />
                  </div>
                  <div className="card-body">
                    <div className="bg-light rounded mb-2" style={{ height: '20px', width: '80%' }}></div>
                    <div className="bg-light rounded mb-2" style={{ height: '16px', width: '60%' }}></div>
                    <div className="bg-light rounded" style={{ height: '24px', width: '40%' }}></div>
                  </div>
                  {/* Overlay */}
                  <div
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ backgroundColor: 'rgba(255,255,255,0.85)' }}
                  >
                    <div className="text-center p-3">
                      <FiSearch className="text-primary mb-2" style={{ width: '32px', height: '32px' }} />
                      <p className="text-muted small mb-0">Coming Soon</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message and CTA */}
          <div className="row mt-4">
            <div className="col-12 text-center">
              <p className="text-muted mb-3">{message}</p>
              <Link href={ctaHref} className="btn btn-pills btn-outline-primary">
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
