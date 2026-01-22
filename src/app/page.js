import React from "react";
import Link from "next/link";
import Image from "next/image";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ScrollTop from "./components/scrollTop";
import PageHero from "./components/PageHero";
import FeaturesGrid from "./components/FeaturesGrid";
import ProcessSteps from "./components/ProcessSteps";
import ProofStrip from "./components/ProofStrip";
import PathChooser from "./components/PathChooser";
import CTABanner from "./components/CTABanner";
import ListingPlaceholder from "./components/listings/ListingPlaceholder";
import LocalBusinessSchema from "./components/LocalBusinessSchema";

import { homeContent } from "@/content/pages/home";
import { siteConfig } from "@/content/data/site-config";

export const metadata = {
  title: homeContent.seo.title,
  description: homeContent.seo.description,
};

export default function Home() {
  const { hero, sections } = homeContent;

  // Extract section content by ID for easier access
  const getSection = (id) => sections.find(s => s.id === id);

  const whatYouCanExpect = getSection('what-you-can-expect');
  const howWeWork = getSection('how-we-work');
  const whatClientsSay = getSection('what-clients-say');
  const chooseYourPath = getSection('choose-your-path');
  const listingsSearch = getSection('listings-search');
  const whatHappensNext = getSection('what-happens-next');
  const aboutTeam = getSection('about-team');
  const finalCta = getSection('final-cta');

  return (
    <>
      <LocalBusinessSchema />
      <Navbar navClass="defaultscroll sticky" menuClass="navigation-menu nav-left" />

      {/* Hero Section */}
      <section className="bg-half-170 d-table w-100" style={{ backgroundImage: `url('${hero.backgroundImage}')` }}>
        <div className="bg-overlay bg-gradient-overlay-2"></div>
        <div className="container">
          <div className="row mt-5 justify-content-center">
            <div className="col-lg-10">
              <div className="title-heading text-center">
                <h1 className="heading fw-semibold mb-3 text-white title-dark">
                  {hero.headline}
                </h1>
                <p className="text-white-50 para-desc mx-auto mb-0">
                  {hero.subheadline}
                </p>
                <p className="text-white-50 mt-3 mb-0">
                  Serving {siteConfig.serviceArea}.
                </p>
                <div className="mt-4 pt-2">
                  {hero.ctaPrimary && (
                    <Link href={hero.ctaPrimary.href} className="btn btn-pills btn-primary me-2">
                      {hero.ctaPrimary.label}
                    </Link>
                  )}
                  {hero.ctaSecondary && (
                    <Link href={hero.ctaSecondary.href} className="btn btn-pills btn-outline-light">
                      {hero.ctaSecondary.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shape Divider */}
      <div className="position-relative">
        <div className="shape overflow-hidden text-white">
          <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
          </svg>
        </div>
      </div>

      <section className="section">
        {/* What You Can Expect */}
        {whatYouCanExpect && (
          <div className="container">
            <FeaturesGrid
              title={whatYouCanExpect.content.title}
              subtitle={whatYouCanExpect.content.subtitle}
              items={whatYouCanExpect.content.items}
              columns={3}
              variant="hexagon"
            />
          </div>
        )}

        {/* How We Work */}
        {howWeWork && (
          <div className="container mt-100 mt-60">
            <ProcessSteps
              title={howWeWork.content.title}
              subtitle={howWeWork.content.subtitle}
              steps={howWeWork.content.steps}
              columns={4}
            />
          </div>
        )}

        {/* What Clients Say */}
        {whatClientsSay && (
          <div className="container mt-100 mt-60">
            <ProofStrip
              title={whatClientsSay.content.title}
              subtitle={whatClientsSay.content.subtitle}
              quotes={whatClientsSay.content.quotes}
              showReadMore={true}
              readMoreHref="/reviews"
            />
          </div>
        )}

        {/* Choose Your Path */}
        {chooseYourPath && (
          <div className="container mt-100 mt-60">
            <PathChooser
              title={chooseYourPath.content.title}
              subtitle={chooseYourPath.content.subtitle}
              items={chooseYourPath.content.items}
            />
          </div>
        )}

        {/* Listings & Market Search */}
        {listingsSearch && (
          <div className="container mt-100 mt-60">
            <ListingPlaceholder
              title={listingsSearch.content.title}
              subtitle={listingsSearch.content.subtitle}
              message={listingsSearch.content.message}
            />
          </div>
        )}

        {/* What Happens When You Reach Out */}
        {whatHappensNext && (
          <div className="container mt-100 mt-60">
            <ProcessSteps
              title={whatHappensNext.content.title}
              subtitle={whatHappensNext.content.subtitle}
              steps={whatHappensNext.content.steps}
              columns={3}
            />
          </div>
        )}

        {/* About the Team */}
        {aboutTeam && (
          <div className="container mt-100 mt-60">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-6">
                <div className="section-title">
                  <h4 className="title mb-3">{aboutTeam.content.title || 'About the Team'}</h4>
                  {aboutTeam.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mb-3" key={index}>{para}</p>
                  ))}
                  {aboutTeam.content.cta && (
                    <div className="mt-4">
                      <Link href={aboutTeam.content.cta.href} className="btn btn-pills btn-outline-primary">
                        {aboutTeam.content.cta.label} <i className="mdi mdi-arrow-right align-middle"></i>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
              <div className="col-lg-6 col-md-6 mt-4 mt-sm-0 pt-2 pt-sm-0">
                <div className="position-relative">
                  <Image
                    src="/images/Pechin-Couple-Kitchen-2.jpg"
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{ width: '100%', height: 'auto' }}
                    className="img-fluid rounded-3 shadow"
                    alt="Pechin Group ICT Team"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Final CTA */}
        {finalCta && (
          <div className="container mt-100 mt-60">
            <CTABanner
              title={finalCta.content.title}
              subtitle={finalCta.content.subtitle}
              ctaLabel={finalCta.content.cta.label}
              ctaHref={finalCta.content.cta.href}
              ctaVariant={finalCta.content.cta.variant}
              noPressureMessage={finalCta.content.noPressureMessage}
            />
          </div>
        )}
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}
