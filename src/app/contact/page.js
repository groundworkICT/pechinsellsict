import React from "react";
import Link from "next/link";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollTop from "../components/scrollTop";
import PageHero from "../components/PageHero";
import ProcessSteps from "../components/ProcessSteps";
import FeaturesGrid from "../components/FeaturesGrid";
import NoPressureMessage from "../components/NoPressureMessage";

import { FiPhone, FiMail, FiMapPin } from "../assets/icons/vander";
import { contactContent } from "@/content/pages/contact";
import { siteConfig } from "@/content/data/site-config";

export const metadata = {
  title: contactContent.seo.title,
  description: contactContent.seo.description,
};

export default function Contact() {
  const { hero, sections } = contactContent;

  // Extract section content by ID
  const getSection = (id) => sections.find(s => s.id === id);

  const intro = getSection('intro');
  const whatHappens = getSection('what-happens');
  const whatWillNotHappen = getSection('what-will-not-happen');
  const noPressureNote = getSection('no-pressure-note');
  const responseTime = getSection('response-time');
  const finalNote = getSection('final-note');

  return (
    <>
      <Navbar navClass="defaultscroll sticky" logolight={true} menuClass="navigation-menu nav-left nav-light" />

      <PageHero
        headline={hero.headline}
        subheadline={hero.subheadline}
        backgroundImage={hero.backgroundImage}
      />

      <section className="section">
        {/* Contact Form + Contact Methods - Main Section */}
        <div className="container">
          <div className="row g-4">
            {/* Contact Form - Left Column */}
            <div className="col-lg-7">
              <div className="card border-0 shadow rounded-3 p-4 h-100">
                <div className="card-body">
                  <h4 className="fw-semibold mb-3">Send Us a Message</h4>
                  <p className="text-muted mb-4">Simply share what you are thinking about. No need to have everything figured out.</p>
                  <form>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Your Name</label>
                        <input type="text" className="form-control" placeholder="Name" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Your Email</label>
                        <input type="email" className="form-control" placeholder="Email" />
                      </div>
                      <div className="col-12">
                        <label className="form-label">Your Phone (Optional)</label>
                        <input type="tel" className="form-control" placeholder="Phone" />
                      </div>
                      <div className="col-12">
                        <label className="form-label">What are you thinking about?</label>
                        <textarea className="form-control" rows="4" placeholder="Tell us a bit about your situation, goals, or questions..."></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary">Send Message</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Methods - Right Column */}
            <div className="col-lg-5">
              <div className="d-flex flex-column gap-4 h-100">
                {/* Phone */}
                <div className="card border-0 shadow rounded-3 p-4">
                  <div className="card-body p-0">
                    <div className="d-flex align-items-center">
                      <div className="feature-icon bg-primary bg-gradient rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '56px', height: '56px' }}>
                        <FiPhone className="text-white" style={{ width: '24px', height: '24px' }} />
                      </div>
                      <div>
                        <h5 className="fw-semibold mb-1">Phone</h5>
                        <p className="text-muted mb-0">
                          <a href={`tel:${siteConfig.contact.phoneDirect.replace(/[^0-9]/g, '')}`} className="text-dark">
                            {siteConfig.contact.phoneDirect}
                          </a>
                          <small className="text-muted ms-2">(Direct)</small>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="card border-0 shadow rounded-3 p-4">
                  <div className="card-body p-0">
                    <div className="d-flex align-items-center">
                      <div className="feature-icon bg-primary bg-gradient rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '56px', height: '56px' }}>
                        <FiMail className="text-white" style={{ width: '24px', height: '24px' }} />
                      </div>
                      <div>
                        <h5 className="fw-semibold mb-1">Email</h5>
                        <p className="text-muted mb-0">
                          <a href={`mailto:${siteConfig.contact.email}`} className="text-dark">
                            {siteConfig.contact.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="card border-0 shadow rounded-3 p-4">
                  <div className="card-body p-0">
                    <div className="d-flex align-items-center">
                      <div className="feature-icon bg-primary bg-gradient rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3" style={{ width: '56px', height: '56px' }}>
                        <FiMapPin className="text-white" style={{ width: '24px', height: '24px' }} />
                      </div>
                      <div>
                        <h5 className="fw-semibold mb-1">Location</h5>
                        <p className="text-muted mb-0">
                          {siteConfig.address.street}<br />
                          {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* No Pressure Note */}
                {noPressureNote && noPressureNote.content.paragraphs.length > 0 && (
                  <div className="mt-auto pt-2">
                    {noPressureNote.content.paragraphs.map((para, index) => (
                      <p className="text-muted para-desc fst-italic mb-0" key={index}>{para}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* What Happens After You Reach Out */}
        {whatHappens && (
          <div className="container mt-100 mt-60">
            <ProcessSteps
              title={whatHappens.content.title}
              subtitle={whatHappens.content.subtitle}
              steps={whatHappens.content.steps}
              columns={3}
            />
          </div>
        )}

        {/* What Will NOT Happen */}
        {whatWillNotHappen && (
          <div className="container mt-100 mt-60">
            <FeaturesGrid
              title={whatWillNotHappen.content.title}
              items={whatWillNotHappen.content.items}
              columns={3}
              variant="card"
            />
          </div>
        )}

        {/* Response Time */}
        {responseTime && (
          <div className="container mt-100 mt-60">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="section-title text-center">
                  <h4 className="title mb-3">{responseTime.content.title}</h4>
                  {responseTime.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mx-auto mb-2" key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Final Note */}
        {finalNote && (
          <div className="container mt-4">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="section-title text-center">
                  <h6 className="fw-semibold mb-2">{finalNote.content.title}</h6>
                  {finalNote.content.paragraphs.map((para, index) => (
                    <p className="text-muted para-desc mx-auto mb-0" key={index}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
      <ScrollTop />
    </>
  );
}
