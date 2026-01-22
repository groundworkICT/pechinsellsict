import React from "react";
import Image from "next/image";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import FeaturesGrid from "../components/FeaturesGrid";
import ProofStrip from "../components/ProofStrip";

import { aboutContent } from "@/content/pages/about";
import { siteConfig } from "@/content/data/site-config";

export const metadata = {
  title: aboutContent.seo.title,
  description: aboutContent.seo.description,
};

export default function About() {
  const { hero, sections, proofQuotes } = aboutContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const whoWeAre = getSection('who-we-are');
  const whatToExpect = getSection('what-to-expect');
  const whyWeDoThis = getSection('why-we-do-this');
  const proofStrip = getSection('proof-strip');

  return (
    <>
      <Navbar navClass="defaultscroll sticky" logolight={true} menuClass="navigation-menu nav-left nav-light" />

      <PageHero
        headline={hero.headline}
        backgroundImage={hero.backgroundImage}
      />

      <section className="section">
        {/* Who We Are */}
        {whoWeAre && (
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-6">
                <div className="section-title">
                  {whoWeAre.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mb-3" key={index}>{para}</p>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 col-md-6 mt-4 mt-sm-0 pt-2 pt-sm-0">
                <div className="position-relative">
                  <Image
                    src="/images/Asa-And-Brittanie-Pechin.jpg"
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{ width: '100%', height: 'auto' }}
                    className="img-fluid rounded-3 shadow"
                    alt={whoWeAre.content.imageAlt || "Pechin Group ICT Team"}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What You Can Expect */}
        {whatToExpect && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={whatToExpect.content.title}
              items={whatToExpect.content.items}
              columns={3}
              variant="simple"
            />
          </div>
        )}

        {/* Why We Do This */}
        {whyWeDoThis && (
          <div className="container mt-100 mt-60">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="section-title text-center">
                  <h4 className="title mb-3">{whyWeDoThis.content.title}</h4>
                  {whyWeDoThis.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mx-auto mb-0" key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Proof Strip */}
        {proofStrip && (
          <div className="container mt-100 mt-60">
            <ProofStrip
              title="What Clients Say"
              quotes={proofStrip.content}
              showReadMore={true}
              readMoreHref="/reviews"
            />
          </div>
        )}
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}
