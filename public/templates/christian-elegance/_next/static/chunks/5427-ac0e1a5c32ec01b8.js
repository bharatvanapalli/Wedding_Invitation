(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5427], {
        9894: (e, s, i) => {
            "use strict";
            i.d(s, {
                default: () => r
            });
            var l = i(95155),
                a = i(12115);
            let n = [{
                label: "Templates",
                href: "/templates",
                sectionId: "templates"
            }, {
                label: "How It Works",
                href: "/how-it-works",
                sectionId: "how-it-works"
            }, {
                label: "Features",
                href: "#features",
                sectionId: "features"
            }, {
                label: "Blog",
                href: "/blog",
                sectionId: "blog"
            }, {
                label: "Pricing",
                href: "#templates",
                sectionId: "templates"
            }];

            function r() {
                let [e, s] = (0, a.useState)(!1), [i, r] = (0, a.useState)(!1), [t, o] = (0, a.useState)("");
                (0, a.useEffect)(() => {
                    let e = () => s(window.scrollY > 20);
                    return window.addEventListener("scroll", e, {
                        passive: !0
                    }), () => window.removeEventListener("scroll", e)
                }, []), (0, a.useEffect)(() => {
                    let e = [];
                    return n.forEach(s => {
                        let i = document.getElementById(s.sectionId);
                        if (!i) return;
                        let l = new IntersectionObserver(e => {
                            let [i] = e;
                            i.isIntersecting && o(s.sectionId)
                        }, {
                            rootMargin: "-40% 0px -55% 0px"
                        });
                        l.observe(i), e.push(l)
                    }), () => e.forEach(e => e.disconnect())
                }, []), (0, a.useEffect)(() => (i ? document.body.style.overflow = "hidden" : document.body.style.overflow = "", () => {
                    document.body.style.overflow = ""
                }), [i]);
                let c = (0, a.useCallback)(e => {
                    r(!1);
                    let s = document.getElementById(e.sectionId);
                    s ? s.scrollIntoView({
                        behavior: "smooth"
                    }) : e.href.startsWith("#") || (window.location.href = e.href)
                }, []);
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)("nav", {
                        className: "iv-nav ".concat(e ? "iv-nav--scrolled" : ""),
                        children: (0, l.jsxs)("div", {
                            className: "iv-nav__inner",
                            children: [(0, l.jsxs)("a", {
                                href: "/",
                                className: "iv-nav__logo iv-font-display",
                                children: ["MyShaadhi", (0, l.jsx)("span", {
                                    className: "iv-nav__logo-accent",
                                    children: "Link"
                                })]
                            }), (0, l.jsx)("ul", {
                                className: "iv-nav__links",
                                children: n.map(e => (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        className: "iv-nav__link ".concat(t === e.sectionId ? "iv-nav__link--active" : ""),
                                        href: e.href,
                                        onClick: s => {
                                            s.preventDefault(), c(e)
                                        },
                                        children: e.label
                                    })
                                }, e.sectionId))
                            }), (0, l.jsx)("a", {
                                className: "iv-nav__cta",
                                href: "#templates",
                                onClick: e => {
                                    e.preventDefault(), c(n.find(e => "templates" === e.sectionId))
                                },
                                children: "Get Started"
                            }), (0, l.jsx)("button", {
                                className: "iv-nav__menu-btn",
                                onClick: () => r(!0),
                                "aria-label": "Open menu",
                                children: (0, l.jsxs)("svg", {
                                    width: "24",
                                    height: "24",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    children: [(0, l.jsx)("line", {
                                        x1: "3",
                                        y1: "6",
                                        x2: "21",
                                        y2: "6"
                                    }), (0, l.jsx)("line", {
                                        x1: "3",
                                        y1: "12",
                                        x2: "21",
                                        y2: "12"
                                    }), (0, l.jsx)("line", {
                                        x1: "3",
                                        y1: "18",
                                        x2: "21",
                                        y2: "18"
                                    })]
                                })
                            })]
                        })
                    }), (0, l.jsxs)("div", {
                        className: "iv-mobile-menu ".concat(i ? "iv-mobile-menu--open" : ""),
                        children: [(0, l.jsxs)("span", {
                            className: "iv-mobile-menu__logo iv-font-display",
                            children: ["MyShaadhi", (0, l.jsx)("span", {
                                className: "iv-mobile-menu__logo-accent",
                                children: "Link"
                            })]
                        }), (0, l.jsx)("button", {
                            className: "iv-mobile-menu__close",
                            onClick: () => r(!1),
                            "aria-label": "Close menu",
                            children: (0, l.jsxs)("svg", {
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                children: [(0, l.jsx)("line", {
                                    x1: "18",
                                    y1: "6",
                                    x2: "6",
                                    y2: "18"
                                }), (0, l.jsx)("line", {
                                    x1: "6",
                                    y1: "6",
                                    x2: "18",
                                    y2: "18"
                                })]
                            })
                        }), n.map(e => (0, l.jsx)("a", {
                            className: "iv-mobile-menu__link",
                            href: e.href,
                            onClick: s => {
                                s.preventDefault(), c(e)
                            },
                            children: e.label
                        }, e.sectionId)), (0, l.jsx)("a", {
                            className: "iv-btn iv-btn--primary",
                            href: "#templates",
                            onClick: e => {
                                e.preventDefault(), c(n.find(e => "templates" === e.sectionId))
                            },
                            children: "Get Started"
                        })]
                    })]
                })
            }
        },
        45861: (e, s, i) => {
            "use strict";
            i.r(s), i.d(s, {
                default: () => a
            });
            var l = i(95155);

            function a() {
                return (0, l.jsxs)("footer", {
                    className: "iv-footer",
                    children: [(0, l.jsxs)("div", {
                        className: "iv-footer__inner",
                        children: [(0, l.jsxs)("div", {
                            className: "iv-footer__brand",
                            children: [(0, l.jsxs)("div", {
                                className: "iv-footer__logo iv-font-display",
                                children: ["MyShaadhi", (0, l.jsx)("span", {
                                    className: "iv-footer__logo-accent",
                                    children: "Link"
                                })]
                            }), (0, l.jsx)("p", {
                                className: "iv-footer__tagline",
                                children: "Beautiful, personalized digital wedding invitations crafted with love and cultural care for your special day."
                            })]
                        }), (0, l.jsxs)("div", {
                            children: [(0, l.jsx)("h4", {
                                className: "iv-footer__heading",
                                children: "Quick Links"
                            }), (0, l.jsxs)("ul", {
                                className: "iv-footer__links",
                                children: [(0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/templates",
                                        className: "iv-footer__link",
                                        children: "All Templates"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/how-it-works",
                                        className: "iv-footer__link",
                                        children: "How It Works"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "#features",
                                        className: "iv-footer__link",
                                        children: "Features"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/pricing",
                                        className: "iv-footer__link",
                                        children: "Pricing"
                                    })
                                })]
                            })]
                        }), (0, l.jsxs)("div", {
                            children: [(0, l.jsx)("h4", {
                                className: "iv-footer__heading",
                                children: "Popular Templates"
                            }), (0, l.jsxs)("ul", {
                                className: "iv-footer__links",
                                children: [(0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/templates/south-indian",
                                        className: "iv-footer__link",
                                        children: "South Indian"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/templates/royal-premium",
                                        className: "iv-footer__link",
                                        children: "Royal Premium"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/templates/classic",
                                        className: "iv-footer__link",
                                        children: "Classic"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "/templates/signature-of-love",
                                        className: "iv-footer__link",
                                        children: "Signature of Love"
                                    })
                                })]
                            })]
                        }), (0, l.jsxs)("div", {
                            children: [(0, l.jsx)("h4", {
                                className: "iv-footer__heading",
                                children: "Get In Touch"
                            }), (0, l.jsxs)("ul", {
                                className: "iv-footer__links",
                                children: [(0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "https://wa.me/919553143929",
                                        className: "iv-footer__link",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: "WhatsApp"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "https://instagram.com/myshaadilink",
                                        className: "iv-footer__link",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: "Instagram"
                                    })
                                }), (0, l.jsx)("li", {
                                    children: (0, l.jsx)("a", {
                                        href: "mailto:hello@myshaadhilink.in",
                                        className: "iv-footer__link",
                                        children: "hello@myshaadhilink.in"
                                    })
                                })]
                            })]
                        })]
                    }), (0, l.jsxs)("div", {
                        className: "iv-footer__bottom",
                        children: [(0, l.jsxs)("span", {
                            className: "iv-footer__copyright",
                            children: ["\xa9 ", new Date().getFullYear(), " MyShaadhi Link. All rights reserved."]
                        }), (0, l.jsxs)("div", {
                            className: "iv-footer__social",
                            children: [(0, l.jsx)("a", {
                                href: "https://instagram.com/myshaadilink",
                                className: "iv-footer__social-link",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": "Instagram",
                                children: (0, l.jsxs)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: [(0, l.jsx)("rect", {
                                        x: "2",
                                        y: "2",
                                        width: "20",
                                        height: "20",
                                        rx: "5",
                                        ry: "5"
                                    }), (0, l.jsx)("path", {
                                        d: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                                    }), (0, l.jsx)("line", {
                                        x1: "17.5",
                                        y1: "6.5",
                                        x2: "17.51",
                                        y2: "6.5"
                                    })]
                                })
                            }), (0, l.jsx)("a", {
                                href: "https://wa.me/919553143929",
                                className: "iv-footer__social-link",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": "WhatsApp",
                                children: (0, l.jsx)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: (0, l.jsx)("path", {
                                        d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                    })
                                })
                            })]
                        })]
                    })]
                })
            }
        },
        92322: () => {}
    }
]);