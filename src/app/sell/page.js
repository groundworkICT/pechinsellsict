import React from "react";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import FeaturesGrid from "../components/FeaturesGrid";
import ProcessSteps from "../components/ProcessSteps";
import ProofStrip from "../components/ProofStrip";
import CTABanner from "../components/CTABanner";

import { sellContent } from "@/content/pages/sell";

export const metadata = {
  title: sellContent.seo.title,
  description: sellContent.seo.description,
};

export default function Sell() {
  const { hero, sections, proofQuotes } = sellContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const intro = getSection('intro');
  const pricingTiming = getSection('pricing-timing');
  const prepChecklist = getSection('prep-checklist');
  const communication = getSection('communication');
  const proofStrip = getSection('proof-strip');
  const cta = getSection('cta');

  return (
    <>
      <Navbar navClass="defaultscroll sticky" logolight={true} menuClass="navigation-menu nav-left nav-light" />

      <PageHero
        headline={hero.headline}
        subheadline={hero.subheadline}
        backgroundImage={hero.backgroundImage}
      />

      <section className="section">
        {/* Intro */}
        {intro && intro.content.paragraphs.length > 0 && (
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {intro.content.paragraphs.map((para, index) => (
                  <p className="text-muted para-desc text-center mx-auto mb-0" key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pricing & Timing */}
        {pricingTiming && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={pricingTiming.content.title}
              subtitle={pricingTiming.content.subtitle}
              items={pricingTiming.content.items}
              columns={3}
              variant="card"
            />
          </div>
        )}

        {/* Prep Checklist */}
        {prepChecklist && (
          <div className="container mt-100 mt-60">
            <ProcessSteps
              title={prepChecklist.content.title}
              subtitle={prepChecklist.content.subtitle}
              steps={prepChecklist.content.steps}
              columns={3}
            />
          </div>
        )}

        {/* Communication Commitments */}
        {communication && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={communication.content.title}
              subtitle={communication.content.subtitle}
              items={communication.content.items}
              columns={4}
              variant="simple"
            />
          </div>
        )}

        {/* Proof Strip */}
        {proofStrip && (
          <div className="container mt-100 mt-60">
            <ProofStrip
              title="What Sellers Say"
              quotes={proofStrip.content}
              showReadMore={true}
              readMoreHref="/reviews"
            />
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
