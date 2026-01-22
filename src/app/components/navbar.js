'use client'
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { FiPhone } from '../assets/icons/vander';
import { primaryNavigation, utilityNavigation } from '@/content/data/navigation';
import { siteConfig } from '@/content/data/site-config';

export default function Navbar({ navClass, logolight, menuClass }) {
    let [scroll, setScroll] = useState(false);
    let [isMenu, setisMenu] = useState(false);

    useEffect(() => {
        activateMenu();
        window.addEventListener("scroll", () => {
            setScroll(window.scrollY > 50);
        });
        window.scrollTo(0, 0);
    }, []);

    const toggleMenu = () => {
        setisMenu(!isMenu);
        if (document.getElementById("navigation")) {
            const anchorArray = Array.from(document.getElementById("navigation").getElementsByTagName("a"));
            anchorArray.forEach(element => {
                element.addEventListener('click', (elem) => {
                    const target = elem.target.getAttribute("href");
                    if (target !== "") {
                        if (elem.target.nextElementSibling) {
                            var submenu = elem.target.nextElementSibling.nextElementSibling;
                            if (submenu) {
                                submenu.classList.toggle('open');
                            }
                        }
                    }
                });
            });
        }
    };

    function getClosest(elem, selector) {
        if (!Element.prototype.matches) {
            Element.prototype.matches =
                Element.prototype.matchesSelector ||
                Element.prototype.mozMatchesSelector ||
                Element.prototype.msMatchesSelector ||
                Element.prototype.oMatchesSelector ||
                Element.prototype.webkitMatchesSelector ||
                function (s) {
                    var matches = (this.document || this.ownerDocument).querySelectorAll(s),
                        i = matches.length;
                    while (--i >= 0 && matches.item(i) !== this) { }
                    return i > -1;
                };
        }

        for (; elem && elem !== document; elem = elem.parentNode) {
            if (elem.matches(selector)) return elem;
        }
        return null;
    }

    function activateMenu() {
        var menuItems = document.getElementsByClassName("sub-menu-item");
        if (menuItems) {
            var matchingMenuItem = null;
            for (var idx = 0; idx < menuItems.length; idx++) {
                if (menuItems[idx].href === window.location.href) {
                    matchingMenuItem = menuItems[idx];
                }
            }

            if (matchingMenuItem) {
                matchingMenuItem.classList.add('active');

                var immediateParent = getClosest(matchingMenuItem, 'li');
                if (immediateParent) {
                    immediateParent.classList.add('active');
                }

                var parent = getClosest(immediateParent, '.child-menu-item');
                if (parent) {
                    parent.classList.add('active');
                }

                var parentMenu = getClosest(parent || immediateParent, '.parent-menu-item');
                if (parentMenu) {
                    parentMenu.classList.add('active');

                    var parentMenuitem = parentMenu.querySelector('.menu-item');
                    if (parentMenuitem) {
                        parentMenuitem.classList.add('active');
                    }

                    var parentOfParent = getClosest(parentMenu, '.parent-parent-menu-item');
                    if (parentOfParent) {
                        parentOfParent.classList.add('active');
                    }
                } else {
                    var parentOfParent = getClosest(matchingMenuItem, '.parent-parent-menu-item');
                    if (parentOfParent) {
                        parentOfParent.classList.add('active');
                    }
                }
            }
        }
    }

    return (
        <>
            <header id="topnav" className={`${scroll ? "nav-sticky" : ""} ${navClass}`}>
                <div className="container">
                    <Link className="logo" href="/">
                        <Image src='/images/Pechin-Group-ICT-Logo.png' width={160} height={40} alt="Pechin Group ICT" style={{ objectFit: 'contain' }} />
                    </Link>

                    <div className="menu-extras">
                        <div className="menu-item">
                            <Link href="#" className={`navbar-toggle ${isMenu ? 'open' : ''}`} id="isToggle" onClick={() => toggleMenu()}>
                                <div className="lines">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Phone number and Start Here button */}
                    <ul className="buy-button list-inline mb-0">
                        <li className="list-inline-item mb-0 d-none d-md-inline-block">
                            <a
                                href={`tel:${siteConfig.contact.phoneDirect.replace(/[^0-9]/g, '')}`}
                                className={`d-flex align-items-center ${scroll ? 'text-dark' : 'text-white'}`}
                            >
                                <FiPhone className="me-2" />
                                <span className="fw-medium">{siteConfig.contact.phoneDirect}</span>
                            </a>
                        </li>
                        {utilityNavigation.map((item, index) => (
                            <li className="list-inline-item ps-2 mb-0" key={index}>
                                <Link href={item.href} className="btn btn-pills btn-primary">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div id="navigation" style={{ display: isMenu ? 'block' : 'none' }}>
                        <ul className={menuClass}>
                            {/* Home link */}
                            <li>
                                <Link href="/" className="sub-menu-item">Home</Link>
                            </li>

                            {/* Primary navigation items */}
                            {primaryNavigation.map((item, index) => (
                                <li key={index}>
                                    <Link href={item.href} className="sub-menu-item">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </header>
        </>
    );
}
