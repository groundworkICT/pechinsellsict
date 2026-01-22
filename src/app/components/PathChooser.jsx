import React from "react";
import Link from "next/link";
import { FiHome, FiDollarSign, FiTrendingUp, FiArrowRight } from '../assets/icons/vander';

const iconMap = {
  home: FiHome,
  buy: FiHome,
  sell: FiDollarSign,
  invest: FiTrendingUp,
};

export default function PathChooser({
  title,
  subtitle,
  items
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
        {items.map((item, index) => {
          // Try to guess icon from href if not provided
          const iconKey = item.icon || item.href.replace('/', '');
          const IconComponent = iconMap[iconKey] || FiHome;

          return (
            <div className="col-lg-4 col-md-6" key={index}>
              <Link href={item.href} className="text-decoration-none">
                <div className="card border-0 shadow rounded-3 p-4 h-100 hover-shadow-lg" style={{ transition: 'all 0.3s ease' }}>
                  <div className="card-body p-0 text-center">
                    <div className="feature-icon bg-primary bg-gradient rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                      <IconComponent className="text-white" style={{ width: '28px', height: '28px' }} />
                    </div>
                    <h5 className="fw-semibold text-dark mb-2">{item.title}</h5>
                    <p className="text-muted mb-3">{item.description}</p>
                    <span className="text-primary d-inline-flex align-items-center">
                      Learn more <FiArrowRight className="ms-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
