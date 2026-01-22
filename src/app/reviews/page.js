'use client';
import React, { useState } from "react";
import Link from "next/link";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import ProofStrip from "../components/ProofStrip";
import ReviewsFilter from "../components/ReviewsFilter";
import ReviewCard from "../components/ReviewCard";
import CTABanner from "../components/CTABanner";

import { reviewsContent } from "@/content/pages/reviews";
import { reviews, highlightQuotes } from "@/content/data/reviews";

export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { hero, sections } = reviewsContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const highlightSection = getSection('highlight-quotes');
  const reviewsNote = getSection('reviews-note');
  const cta = getSection('cta');

  // Filter reviews based on active filter
  const filteredReviews = activeFilter === 'all'
    ? reviews
    : reviews.filter(r => r.category === activeFilter);

  return (
    <>
      <Navbar navClass="defaultscroll sticky" logolight={true} menuClass="navigation-menu nav-left nav-light" />

      <PageHero
        headline={hero.headline}
        subheadline={hero.subheadline}
        backgroundImage={hero.backgroundImage}
      />

      <section className="section">
        {/* Highlight Quotes */}
        {highlightSection && (
          <div className="container">
            <ProofStrip
              title={highlightSection.content.title}
              subtitle={highlightSection.content.subtitle}
              quotes={highlightSection.content.quotes}
              showReadMore={false}
            />
          </div>
        )}

        {/* Filter Section */}
        <div className="container mt-100 mt-60">
          <div className="row justify-content-center">
            <div className="col">
              <div className="section-title text-center mb-4 pb-2">
                <h4 className="title mb-3">Browse Reviews by Situation</h4>
                <p className="text-muted para-desc mb-0 mx-auto">Use the filters below to see experiences similar to your own situation.</p>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mt-4">
            <div className="col-lg-10">
              <ReviewsFilter
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
              />
            </div>
          </div>
        </div>

        {/* Filtered Reviews Grid */}
        <div className="container mt-5">
          <div className="row g-4">
            {filteredReviews.map((review) => (
              <div className="col-lg-4 col-md-6" key={review.id}>
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <div className="row justify-content-center mt-4">
              <div className="col-lg-8 text-center">
                <p className="text-muted">No reviews found for this category yet.</p>
              </div>
            </div>
          )}
        </div>

        {/* Google Reviews Placeholder */}
        <div className="container mt-100 mt-60">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="card border-0 shadow rounded-3 p-4">
                <div className="card-body text-center">
                  <h5 className="fw-semibold mb-3">Full Reviews</h5>
                  <p className="text-muted mb-4">Below you can read additional verified reviews from Google and other platforms.</p>
                  <div className="bg-light rounded-3 p-5">
                    <p className="text-muted small mb-0">
                      Google Reviews integration coming soon.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Note */}
        {reviewsNote && (
          <div className="container mt-100 mt-60">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="section-title text-center">
                  <h6 className="fw-semibold mb-2">{reviewsNote.content.title}</h6>
                  {reviewsNote.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mx-auto mb-0" key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        {cta && (
          <div className="container mt-100 mt-60">
            <CTABanner
              title={cta.content.title}
              subtitle={cta.content.subtitle}
              ctaLabel={cta.content.cta.label}
              ctaHref={cta.content.cta.href}
              ctaVariant={cta.content.cta.variant}
              noPressureMessage={cta.content.noPressureMessage}
            />
          </div>
        )}
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}
