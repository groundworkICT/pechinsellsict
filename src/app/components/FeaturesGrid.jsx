import React from "react";
import { FiHexagon, FiCheck, FiTarget, FiShield, FiHeart, FiTrendingUp, FiDollarSign, FiClock, FiHome, FiKey, FiFileText, FiMessageCircle } from '../assets/icons/vander';

// Map of icon names to components for flexibility
const iconMap = {
  check: FiCheck,
  target: FiTarget,
  shield: FiShield,
  heart: FiHeart,
  trending: FiTrendingUp,
  dollar: FiDollarSign,
  clock: FiClock,
  home: FiHome,
  key: FiKey,
  file: FiFileText,
  message: FiMessageCircle,
};

export default function FeaturesGrid({
  title,
  subtitle,
  items,
  columns = 3, // 2, 3, or 4
  showIcons = true,
  variant = "hexagon" // "hexagon" | "simple" | "card"
}) {
  const colClass = {
    2: "col-md-6",
    3: "col-md-4",
    4: "col-lg-3 col-md-6",
  };

  const renderHexagonItem = (item, index) => {
    const IconComponent = item.icon ? (iconMap[item.icon] || FiCheck) : FiCheck;
    return (
      <div className={colClass[columns] || "col-md-4"} key={index}>
        <div className="position-relative features text-center mx-lg-4 px-md-1">
          {showIcons && (
            <div className="feature-icon position-relative overflow-hidden d-flex justify-content-center">
              <FiHexagon className="hexagon" />
              <div className="position-absolute top-50 start-50 translate-middle">
                <IconComponent className="fea icon-m-md text-primary" />
              </div>
            </div>
          )}
          <div className="mt-4">
            <h5 className="fw-medium title text-dark">{item.title}</h5>
            <p className="text-muted mt-3 mb-0">{item.description}</p>
          </div>
        </div>
      </div>
    );
  };

  const renderSimpleItem = (item, index) => (
    <div className={colClass[columns] || "col-md-4"} key={index}>
      <div className="d-flex mb-4">
        <div className="flex-shrink-0">
          <FiCheck className="fea icon-sm text-primary mt-1" />
        </div>
        <div className="flex-grow-1 ms-3">
          <h6 className="fw-semibold mb-2">{item.title}</h6>
          <p className="text-muted mb-0">{item.description}</p>
        </div>
      </div>
    </div>
  );

  const renderCardItem = (item, index) => (
    <div className={colClass[columns] || "col-md-4"} key={index}>
      <div className="card border-0 shadow rounded-3 p-4 h-100">
        <div className="card-body p-0">
          <h5 className="fw-semibold mb-3">{item.title}</h5>
          <p className="text-muted mb-0">{item.description}</p>
        </div>
      </div>
    </div>
  );

  const renderItem = variant === "simple" ? renderSimpleItem : variant === "card" ? renderCardItem : renderHexagonItem;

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
        {items.map((item, index) => renderItem(item, index))}
      </div>
    </>
  );
}
