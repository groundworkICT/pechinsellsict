import React from "react";
import Link from "next/link";
import Image from "next/image";

import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone } from "../assets/icons/vander";
import { footerNavigation } from '@/content/data/navigation';
import { siteConfig } from '@/content/data/site-config';

export default function Footer() {
    return (
        <>
            <section className="bg-building-pic d-table w-100" style={{ backgroundImage: "url('/images/building.png')" }}></section>
            <footer className="bg-footer">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="footer-py-60 footer-border">
                                <div className="row">
                                    {/* Logo and Description */}
                                    <div className="col-lg-4 col-12 mb-0 mb-md-4 pb-0 pb-md-2">
                                        <Link href="/" className="logo-footer">
                                            <Image src='/images/Pechin-Group-ICT-Logo.png' width={160} height={40} alt={siteConfig.businessName} style={{ objectFit: 'contain' }} />
                                        </Link>
                                        <p className="mt-4">{siteConfig.tagline}</p>
                                        <p className="text-muted small mb-0">
                                            {siteConfig.brokerage}
                                        </p>
                                        {siteConfig.social.facebook || siteConfig.social.instagram ? (
                                            <ul className="list-unstyled social-icon foot-social-icon mb-0 mt-4">
                                                {siteConfig.social.facebook && (
                                                    <li className="list-inline-item">
                                                        <Link href={siteConfig.social.facebook} target="_blank" className="rounded-3">
                                                            <FiFacebook className="fea icon-sm align-middle" />
                                                        </Link>
                                                    </li>
                                                )}
                                                {siteConfig.social.instagram && (
                                                    <li className="list-inline-item">
                                                        <Link href={siteConfig.social.instagram} target="_blank" className="rounded-3">
                                                            <FiInstagram className="fea icon-sm align-middle" />
                                                        </Link>
                                                    </li>
                                                )}
                                            </ul>
                                        ) : null}
                                    </div>

                                    {/* Services Links */}
                                    <div className="col-lg-2 col-md-4 col-12 mt-4 mt-sm-0 pt-2 pt-sm-0">
                                        <h5 className="footer-head">Services</h5>
                                        <ul className="list-unstyled footer-list mt-4">
                                            {footerNavigation.services.map((item, index) => (
                                                <li key={index}>
                                                    <Link href={item.href} className="text-foot">
                                                        <i className="mdi mdi-chevron-right align-middle me-1"></i> {item.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Company Links */}
                                    <div className="col-lg-2 col-md-4 col-12 mt-4 mt-sm-0 pt-2 pt-sm-0">
                                        <h5 className="footer-head">Company</h5>
                                        <ul className="list-unstyled footer-list mt-4">
                                            {footerNavigation.company.map((item, index) => (
                                                <li key={index}>
                                                    <Link href={item.href} className="text-foot">
                                                        <i className="mdi mdi-chevron-right align-middle me-1"></i> {item.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Contact Details */}
                                    <div className="col-lg-4 col-md-4 col-12 mt-4 mt-sm-0 pt-2 pt-sm-0">
                                        <h5 className="footer-head">Contact Details</h5>

                                        <div className="d-flex mt-4">
                                            <FiMapPin className="fea icon-sm text-primary mt-1 me-3 flex-shrink-0" />
                                            <div>
                                                <p className="mb-2">
                                                    {siteConfig.address.street}<br />
                                                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="d-flex mt-4">
                                            <FiMail className="fea icon-sm text-primary mt-1 me-3 flex-shrink-0" />
                                            <Link href={`mailto:${siteConfig.contact.email}`} className="text-foot">
                                                {siteConfig.contact.email}
                                            </Link>
                                        </div>

                                        <div className="d-flex mt-4">
                                            <FiPhone className="fea icon-sm text-primary mt-1 me-3 flex-shrink-0" />
                                            <div>
                                                <Link href={`tel:${siteConfig.contact.phoneDirect.replace(/[^0-9]/g, '')}`} className="text-foot d-block">
                                                    {siteConfig.contact.phoneDirect} <small className="text-muted">(Direct)</small>
                                                </Link>
                                                <Link href={`tel:${siteConfig.contact.phoneOffice.replace(/[^0-9]/g, '')}`} className="text-foot d-block mt-1">
                                                    {siteConfig.contact.phoneOffice} <small className="text-muted">(Office)</small>
                                                </Link>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <small className="text-muted">
                                                License #: {siteConfig.licenses.join(' & ')}
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-py-30 footer-bar">
                    <div className="container text-center">
                        <div className="row">
                            <div className="col">
                                <div className="text-center">
                                    <p className="mb-0">
                                        © {new Date().getFullYear()} {siteConfig.businessName}. {siteConfig.serviceArea}.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
