import React from "react";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import FeaturesGrid from "../components/FeaturesGrid";
import ProcessSteps from "../components/ProcessSteps";
import ProofStrip from "../components/ProofStrip";
import FAQAccordion from "../components/FAQAccordion";
import CTABanner from "../components/CTABanner";

import { buyContent } from "@/content/pages/buy";

export const metadata = {
  title: buyContent.seo.title,
  description: buyContent.seo.description,
};

export default function Buy() {
  const { hero, sections, proofQuotes } = buyContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const intro = getSection('intro');
  const whatWeHelpDecide = getSection('what-we-help-decide');
  const buyerPlan = getSection('buyer-plan');
  const commonQuestions = getSection('common-questions');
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

        {/* What We'll Help You Decide */}
        {whatWeHelpDecide && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={whatWeHelpDecide.content.title}
              subtitle={whatWeHelpDecide.content.subtitle}
              items={whatWeHelpDecide.content.items}
              columns={4}
              variant="card"
            />
          </div>
        )}

        {/* The Buyer Plan */}
        {buyerPlan && (
          <div className="container mt-100 mt-60">
            <ProcessSteps
              title={buyerPlan.content.title}
              subtitle={buyerPlan.content.subtitle}
              steps={buyerPlan.content.steps}
              columns={5}
            />
          </div>
        )}

        {/* Common Questions */}
        {commonQuestions && (
          <div className="container mt-100 mt-60">
            <FAQAccordion
              title={commonQuestions.content.title}
              items={commonQuestions.content.items}
            />
          </div>
        )}

        {/* Proof Strip */}
        {proofStrip && (
          <div className="container mt-100 mt-60">
            <ProofStrip
              title="What Buyers Say"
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
