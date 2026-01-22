import React from "react";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import FeaturesGrid from "../components/FeaturesGrid";
import ProofStrip from "../components/ProofStrip";
import CTABanner from "../components/CTABanner";

import { investContent } from "@/content/pages/invest";

export const metadata = {
  title: investContent.seo.title,
  description: investContent.seo.description,
};

export default function Invest() {
  const { hero, sections, proofQuotes } = investContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const intro = getSection('intro');
  const howWeHelp = getSection('how-we-help');
  const toughDeals = getSection('tough-deals');
  const commercial = getSection('commercial');
  const commercialNote = getSection('commercial-note');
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

        {/* How We Help Investors */}
        {howWeHelp && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={howWeHelp.content.title}
              subtitle={howWeHelp.content.subtitle}
              items={howWeHelp.content.items}
              columns={4}
              variant="card"
            />
          </div>
        )}

        {/* Tough Deals Made Easier */}
        {toughDeals && (
          <div className="container mt-100 mt-60">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="section-title text-center mb-4 pb-2">
                  <h4 className="title mb-3">{toughDeals.content.title}</h4>
                </div>
                {toughDeals.content.paragraphs.map((para, index) => (
                  <p className="text-muted para-desc text-center mx-auto mb-3" key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Commercial & Lease Experience */}
        {commercial && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={commercial.content.title}
              subtitle={commercial.content.subtitle}
              items={commercial.content.items}
              columns={3}
              variant="card"
            />
          </div>
        )}

        {/* Commercial Note */}
        {commercialNote && commercialNote.content.paragraphs.length > 0 && (
          <div className="container mt-4">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {commercialNote.content.paragraphs.map((para, index) => (
                  <p className="text-muted para-desc text-center mx-auto mb-0" key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Proof Strip */}
        {proofStrip && (
          <div className="container mt-100 mt-60">
            <ProofStrip
              title="What Investors Say"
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
