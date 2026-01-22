import React from "react";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import FeaturesGrid from "../components/FeaturesGrid";
import CTABanner from "../components/CTABanner";

import { startHereContent } from "@/content/pages/start-here";

export const metadata = {
  title: startHereContent.seo.title,
  description: startHereContent.seo.description,
};

export default function StartHere() {
  const { hero, sections } = startHereContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const intro = getSection('intro');
  const whatMattersFirst = getSection('what-matters-first');
  const note = getSection('note');
  const firstConversation = getSection('first-conversation');
  const reassurance = getSection('reassurance');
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
                  <p className="text-muted para-desc text-center mx-auto mb-3" key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* What Matters First */}
        {whatMattersFirst && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={whatMattersFirst.content.title}
              subtitle={whatMattersFirst.content.subtitle}
              items={whatMattersFirst.content.items}
              columns={4}
              variant="card"
            />
          </div>
        )}

        {/* Note */}
        {note && note.content.paragraphs.length > 0 && (
          <div className="container mt-4">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {note.content.paragraphs.map((para, index) => (
                  <p className="text-muted para-desc text-center mx-auto mb-0 fst-italic" key={index}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* First Conversation */}
        {firstConversation && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={firstConversation.content.title}
              subtitle={firstConversation.content.subtitle}
              items={firstConversation.content.items}
              columns={3}
              variant="simple"
            />
          </div>
        )}

        {/* Reassurance */}
        {reassurance && reassurance.content.paragraphs.length > 0 && (
          <div className="container mt-4">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {reassurance.content.paragraphs.map((para, index) => (
                  <p className="text-muted para-desc text-center mx-auto mb-0" key={index}>{para}</p>
                ))}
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
