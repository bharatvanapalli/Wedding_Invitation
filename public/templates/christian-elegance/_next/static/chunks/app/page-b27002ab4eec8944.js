(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8974], {
        1175: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => o
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);

            function o() {
                let e = (0, r.useRef)(null);
                return (0, n.L)(() => {
                    let i = e.current;
                    if (!i) return;
                    let t = i.querySelector(".iv-cta-section__title"),
                        s = i.querySelector(".iv-cta-section__sub");
                    t && a.Ay.from(t, {
                        y: 25,
                        opacity: 0,
                        duration: .7,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: i,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }), s && a.Ay.from(s, {
                        y: 20,
                        opacity: 0,
                        duration: .6,
                        delay: .15,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: i,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let r = i.querySelector(".iv-btn--gold");
                    r && a.Ay.from(r, {
                        scale: .9,
                        duration: .5,
                        delay: .3,
                        ease: "back.out(1.5)",
                        scrollTrigger: {
                            trigger: i,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-section iv-cta-section",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-section__inner",
                        style: {
                            textAlign: "center"
                        },
                        children: [(0, s.jsx)("h2", {
                            className: "iv-cta-section__title iv-font-display",
                            children: "Ready to Create Your Invitation?"
                        }), (0, s.jsx)("p", {
                            className: "iv-cta-section__sub",
                            children: "Join hundreds of couples who made their wedding unforgettable with a beautiful digital invitation."
                        }), (0, s.jsxs)("a", {
                            href: "https://wa.me/919553143929?text=Hi%2C%20I%27d%20like%20to%20create%20a%20wedding%20invitation",
                            className: "iv-btn iv-btn--gold",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: ["Start Your Invitation", (0, s.jsx)("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: (0, s.jsx)("path", {
                                    d: "M3 8h10M9 4l4 4-4 4"
                                })
                            })]
                        })]
                    })
                })
            }
        },
        5865: (e, i, t) => {
            "use strict";
            t.d(i, {
                default: () => o
            });
            var s = t(95155),
                r = t(12115);
            let n = [{
                value: 5,
                suffix: "",
                label: "Premium Templates"
            }, {
                value: 8,
                suffix: "",
                label: "Events Per Card"
            }, {
                value: 10,
                suffix: "",
                label: "Photos Per Gallery"
            }, {
                value: 2,
                suffix: "-4",
                label: "Days Delivery"
            }];

            function a(e) {
                let {
                    value: i,
                    suffix: t,
                    label: n,
                    isDecimal: a = !1,
                    inView: o
                } = e, l = function(e, i, t) {
                    let [s, n] = (0, r.useState)(0);
                    return (0, r.useEffect)(() => {
                        if (!t) return;
                        let s = e / 60,
                            r = 0,
                            a = 0,
                            o = setInterval(() => {
                                r = Math.min(e, s * ++a), n(i ? parseFloat(r.toFixed(1)) : Math.floor(r)), a >= 60 && (n(e), clearInterval(o))
                            }, 2e3 / 60);
                        return () => clearInterval(o)
                    }, [e, i, t]), s
                }(i, a, o);
                return (0, s.jsxs)("div", {
                    className: "iv-stats__item",
                    children: [(0, s.jsxs)("span", {
                        className: "iv-stats__number iv-font-display",
                        children: [a ? l.toFixed(1) : l, t]
                    }), (0, s.jsx)("span", {
                        className: "iv-stats__label",
                        children: n
                    })]
                })
            }

            function o() {
                let e = (0, r.useRef)(null),
                    [i, t] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    let i = new IntersectionObserver(e => {
                        let [s] = e;
                        s.isIntersecting && (t(!0), i.disconnect())
                    }, {
                        threshold: .3
                    });
                    return e.current && i.observe(e.current), () => i.disconnect()
                }, []), (0, s.jsx)("section", {
                    className: "iv-stats",
                    ref: e,
                    children: (0, s.jsx)("div", {
                        className: "iv-stats__inner",
                        children: n.map(e => (0, s.jsx)(a, {
                            value: e.value,
                            suffix: e.suffix,
                            label: e.label,
                            inView: i
                        }, e.label))
                    })
                })
            }
        },
        8567: (e, i, t) => {
            "use strict";
            Object.defineProperty(i, "__esModule", {
                value: !0
            }), Object.defineProperty(i, "workAsyncStorage", {
                enumerable: !0,
                get: function() {
                    return s.workAsyncStorageInstance
                }
            });
            let s = t(17828)
        },
        16536: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => c
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);
            let o = [{
                question: "How does the ordering process work?",
                answer: "It's simple! Choose a template, share your event details (names, dates, venue, photos) via WhatsApp, and we'll customize your invitation. You'll receive a preview within 2–4 days for your approval."
            }, {
                question: "Can I make changes after I receive the preview?",
                answer: "Absolutely. We offer revisions to make sure everything is perfect. Premium plan customers get unlimited revisions until you're 100% happy."
            }, {
                question: "How do guests RSVP through the invitation?",
                answer: "Each invitation has a built-in RSVP form. Guests simply fill in their name and attendance — you get real-time updates on who's coming, no phone calls needed."
            }, {
                question: "Will the invitation work on all phones?",
                answer: "Yes! Our invitations are fully responsive and tested on all devices — Android, iPhone, tablets, and desktops. They load fast and look beautiful everywhere."
            }, {
                question: "How do I share the invitation with guests?",
                answer: "You get a unique link that you can share directly on WhatsApp, Instagram, SMS, or email. Each guest can receive a personalized greeting with their name."
            }, {
                question: "Is there a limit on the number of guests?",
                answer: "No limits! Your invitation link can be shared with as many guests as you want. There's no per-guest charge — you pay once for the invitation."
            }, {
                question: "Do you offer refunds?",
                answer: "Since each invitation is custom-made, we don't offer refunds after work has begun. However, we work closely with you to ensure you're completely satisfied before delivery."
            }];

            function l(e) {
                var i, t;
                let {
                    item: n,
                    isOpen: a,
                    onToggle: o
                } = e, l = (0, r.useRef)(null);
                return (0, s.jsxs)("div", {
                    className: "iv-faq__item ".concat(a ? "iv-faq__item--open" : ""),
                    children: [(0, s.jsxs)("button", {
                        className: "iv-faq__question",
                        onClick: o,
                        children: [(0, s.jsx)("span", {
                            children: n.question
                        }), (0, s.jsx)("svg", {
                            className: "iv-faq__chevron",
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: (0, s.jsx)("path", {
                                d: "M5 7.5l5 5 5-5"
                            })
                        })]
                    }), (0, s.jsx)("div", {
                        className: "iv-faq__answer",
                        ref: l,
                        style: {
                            maxHeight: a ? "".concat(null != (t = null == (i = l.current) ? void 0 : i.scrollHeight) ? t : 200, "px") : "0px"
                        },
                        children: (0, s.jsx)("p", {
                            className: "iv-faq__answer-text",
                            children: n.answer
                        })
                    })]
                })
            }

            function c() {
                let e = (0, r.useRef)(null),
                    [i, t] = (0, r.useState)(0);
                return (0, n.L)(() => {
                    let i = e.current;
                    if (!i) return;
                    let t = i.querySelector(".iv-heading");
                    t && a.Ay.from(t.children, {
                        y: 30,
                        opacity: 0,
                        duration: .7,
                        stagger: .12,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: t,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let s = i.querySelectorAll(".iv-faq__item");
                    a.Ay.from(s, {
                        y: 20,
                        opacity: 0,
                        duration: .5,
                        stagger: .08,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: i.querySelector(".iv-faq__list"),
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-section iv-faq",
                    id: "faq",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-section__inner",
                        children: [(0, s.jsxs)("div", {
                            className: "iv-heading",
                            children: [(0, s.jsx)("h2", {
                                className: "iv-heading__title iv-font-display",
                                children: "Frequently Asked Questions"
                            }), (0, s.jsx)("p", {
                                className: "iv-heading__sub",
                                children: "Everything you need to know about our digital wedding invitations."
                            })]
                        }), (0, s.jsx)("div", {
                            className: "iv-faq__list",
                            children: o.map((e, r) => (0, s.jsx)(l, {
                                item: e,
                                isOpen: i === r,
                                onToggle: () => t(i === r ? null : r)
                            }, e.question))
                        })]
                    })
                })
            }
        },
        17020: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => n
            });
            var s = t(95155);
            let r = [{
                name: "Kavitha & Srinivas",
                location: "Hyderabad",
                text: "Our guests were blown away by the digital invitation. The countdown timer and venue maps made everything so easy!",
                initials: "KS"
            }, {
                name: "Deepika & Ravi",
                location: "Chennai",
                text: "The Telugu Premium template was perfect for our traditional wedding. Every detail was beautiful and cultural.",
                initials: "DR"
            }, {
                name: "Priyanka & Anil",
                location: "Bangalore",
                text: "We loved how easy it was. Within 3 days we had a stunning invitation ready to share on WhatsApp!",
                initials: "PA"
            }];

            function n() {
                return (0, s.jsx)("section", {
                    className: "iv-test-v2",
                    id: "testimonials",
                    children: (0, s.jsxs)("div", {
                        className: "iv-test-v2__inner",
                        children: [(0, s.jsx)("div", {
                            className: "iv-test-v2__header",
                            children: (0, s.jsxs)("h2", {
                                className: "iv-test-v2__title iv-font-display",
                                children: ["Loved by Couples ", (0, s.jsx)("span", {
                                    children: "Across India"
                                })]
                            })
                        }), (0, s.jsx)("div", {
                            className: "iv-test-v2__grid",
                            children: r.map((e, i) => (0, s.jsxs)("div", {
                                className: "iv-test-v2__card".concat(0 === i ? " iv-test-v2__card--featured" : ""),
                                children: [(0, s.jsx)("div", {
                                    className: "iv-test-v2__stars",
                                    children: [void 0, void 0, void 0, void 0, void 0].map((e, i) => (0, s.jsx)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        children: (0, s.jsx)("polygon", {
                                            points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                                        })
                                    }, i))
                                }), (0, s.jsxs)("blockquote", {
                                    className: "iv-test-v2__quote",
                                    children: ['"', e.text, '"']
                                }), (0, s.jsxs)("div", {
                                    className: "iv-test-v2__author",
                                    children: [(0, s.jsx)("div", {
                                        className: "iv-test-v2__avatar",
                                        children: e.initials
                                    }), (0, s.jsxs)("div", {
                                        className: "iv-test-v2__info",
                                        children: [(0, s.jsx)("div", {
                                            className: "iv-test-v2__name",
                                            children: e.name
                                        }), (0, s.jsx)("div", {
                                            className: "iv-test-v2__location",
                                            children: e.location
                                        })]
                                    })]
                                })]
                            }, e.name))
                        }), (0, s.jsxs)("div", {
                            className: "iv-test-v2__trust",
                            children: [(0, s.jsxs)("div", {
                                className: "iv-test-v2__stat",
                                children: [(0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-number",
                                    children: "500+"
                                }), (0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-label",
                                    children: "Happy Couples"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "iv-test-v2__stat",
                                children: [(0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-number",
                                    children: "4.9"
                                }), (0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-label",
                                    children: "Average Rating"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "iv-test-v2__stat",
                                children: [(0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-number",
                                    children: "100%"
                                }), (0, s.jsx)("span", {
                                    className: "iv-test-v2__stat-label",
                                    children: "Satisfaction"
                                })]
                            })]
                        })]
                    })
                })
            }
        },
        17828: (e, i, t) => {
            "use strict";
            Object.defineProperty(i, "__esModule", {
                value: !0
            }), Object.defineProperty(i, "workAsyncStorageInstance", {
                enumerable: !0,
                get: function() {
                    return s
                }
            });
            let s = (0, t(41673).createAsyncLocalStorage)()
        },
        24437: (e, i, t) => {
            "use strict";

            function s(e) {
                let {
                    reason: i,
                    children: t
                } = e;
                return t
            }
            Object.defineProperty(i, "__esModule", {
                value: !0
            }), Object.defineProperty(i, "BailoutToCSR", {
                enumerable: !0,
                get: function() {
                    return s
                }
            }), t(24553)
        },
        26717: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => l
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);
            let o = [{
                number: "01",
                title: "Pick Your Design",
                desc: "Browse our curated collection. Each template is handcrafted with cultural authenticity and premium animations.",
                icon: (0, s.jsxs)("svg", {
                    width: "32",
                    height: "32",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("rect", {
                        x: "3",
                        y: "3",
                        width: "7",
                        height: "7",
                        rx: "1"
                    }), (0, s.jsx)("rect", {
                        x: "14",
                        y: "3",
                        width: "7",
                        height: "7",
                        rx: "1"
                    }), (0, s.jsx)("rect", {
                        x: "3",
                        y: "14",
                        width: "7",
                        height: "7",
                        rx: "1"
                    }), (0, s.jsx)("path", {
                        d: "M14 14h7v7h-7z",
                        strokeDasharray: "2 2"
                    })]
                })
            }, {
                number: "02",
                title: "Share Your Story",
                desc: "Send us your details via WhatsApp — names, dates, venues, and photos. We handle all the customization.",
                icon: (0, s.jsxs)("svg", {
                    width: "32",
                    height: "32",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("path", {
                        d: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                    }), (0, s.jsx)("path", {
                        d: "M8 9h8M8 13h4"
                    })]
                })
            }, {
                number: "03",
                title: "Share & Celebrate",
                desc: "Get your unique link in 2-4 days. Share on WhatsApp, track RSVPs live, and enjoy your special day.",
                icon: (0, s.jsxs)("svg", {
                    width: "32",
                    height: "32",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("circle", {
                        cx: "18",
                        cy: "5",
                        r: "3"
                    }), (0, s.jsx)("circle", {
                        cx: "6",
                        cy: "12",
                        r: "3"
                    }), (0, s.jsx)("circle", {
                        cx: "18",
                        cy: "19",
                        r: "3"
                    }), (0, s.jsx)("path", {
                        d: "M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"
                    })]
                })
            }];

            function l() {
                let e = (0, r.useRef)(null);
                return (0, n.L)(() => {
                    let i = e.current;
                    if (!i) return;
                    let t = i.querySelector(".iv-how__header");
                    t && a.Ay.from(t.children, {
                        y: 40,
                        opacity: 0,
                        duration: .8,
                        stagger: .15,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: t,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let s = i.querySelector(".iv-how__line-fill");
                    s && a.Ay.fromTo(s, {
                        scaleX: 0
                    }, {
                        scaleX: 1,
                        duration: 1.2,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: i.querySelector(".iv-how__timeline"),
                            start: "top 75%",
                            toggleActions: "play none none none"
                        }
                    }), i.querySelectorAll(".iv-how__step").forEach((e, t) => {
                        a.Ay.from(e, {
                            y: 60,
                            opacity: 0,
                            duration: .7,
                            delay: .2 * t,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: i.querySelector(".iv-how__timeline"),
                                start: "top 75%",
                                toggleActions: "play none none none"
                            }
                        })
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-how",
                    id: "how-it-works",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-how__inner",
                        children: [(0, s.jsxs)("div", {
                            className: "iv-how__header",
                            children: [(0, s.jsxs)("h2", {
                                className: "iv-how__title iv-font-display",
                                children: ["Three Steps to Your", (0, s.jsx)("span", {
                                    className: "iv-how__title-accent",
                                    children: " Perfect Invitation"
                                })]
                            }), (0, s.jsx)("p", {
                                className: "iv-how__subtitle",
                                children: "We handle the design and tech. You focus on your celebration."
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "iv-how__timeline",
                            children: [(0, s.jsx)("div", {
                                className: "iv-how__line",
                                children: (0, s.jsx)("div", {
                                    className: "iv-how__line-fill"
                                })
                            }), (0, s.jsx)("div", {
                                className: "iv-how__steps",
                                children: o.map((e, i) => (0, s.jsxs)("div", {
                                    className: "iv-how__step",
                                    children: [(0, s.jsx)("div", {
                                        className: "iv-how__step-marker",
                                        children: (0, s.jsx)("span", {
                                            className: "iv-how__step-number",
                                            children: e.number
                                        })
                                    }), (0, s.jsxs)("div", {
                                        className: "iv-how__step-content",
                                        children: [(0, s.jsx)("div", {
                                            className: "iv-how__step-icon",
                                            children: e.icon
                                        }), (0, s.jsx)("h3", {
                                            className: "iv-how__step-title",
                                            children: e.title
                                        }), (0, s.jsx)("p", {
                                            className: "iv-how__step-desc",
                                            children: e.desc
                                        })]
                                    }), i < o.length - 1 && (0, s.jsx)("div", {
                                        className: "iv-how__step-arrow",
                                        children: (0, s.jsx)("svg", {
                                            width: "24",
                                            height: "24",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            children: (0, s.jsx)("path", {
                                                d: "M5 12h14M12 5l7 7-7 7"
                                            })
                                        })
                                    })]
                                }, e.number))
                            })]
                        }), (0, s.jsx)("div", {
                            className: "iv-how__cta",
                            children: (0, s.jsxs)("a", {
                                href: "#templates",
                                className: "iv-how__cta-link",
                                children: ["Browse Templates", (0, s.jsx)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    children: (0, s.jsx)("path", {
                                        d: "M3 8h10M9 4l4 4-4 4"
                                    })
                                })]
                            })
                        })]
                    })
                })
            }
        },
        36552: (e, i, t) => {
            "use strict";

            function s(e) {
                let {
                    moduleIds: i
                } = e;
                return null
            }
            Object.defineProperty(i, "__esModule", {
                value: !0
            }), Object.defineProperty(i, "PreloadChunks", {
                enumerable: !0,
                get: function() {
                    return s
                }
            }), t(95155), t(47650), t(8567), t(77278)
        },
        41673: (e, i) => {
            "use strict";
            Object.defineProperty(i, "__esModule", {
                value: !0
            }), ! function(e, i) {
                for (var t in i) Object.defineProperty(e, t, {
                    enumerable: !0,
                    get: i[t]
                })
            }(i, {
                bindSnapshot: function() {
                    return a
                },
                createAsyncLocalStorage: function() {
                    return n
                },
                createSnapshot: function() {
                    return o
                }
            });
            let t = Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"), "__NEXT_ERROR_CODE", {
                value: "E504",
                enumerable: !1,
                configurable: !0
            });
            class s {
                disable() {
                    throw t
                }
                getStore() {}
                run() {
                    throw t
                }
                exit() {
                    throw t
                }
                enterWith() {
                    throw t
                }
                static bind(e) {
                    return e
                }
            }
            let r = "undefined" != typeof globalThis && globalThis.AsyncLocalStorage;

            function n() {
                return r ? new r : new s
            }

            function a(e) {
                return r ? r.bind(e) : s.bind(e)
            }

            function o() {
                return r ? r.snapshot() : function(e, ...i) {
                    return e(...i)
                }
            }
        },
        42478: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => l
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);
            let o = [{
                name: "Standard",
                price: "4,999",
                featured: !1,
                features: ["Premium template design", "Up to 6 event cards", "Photo gallery (up to 10 photos)", "Live countdown timer", "Google Maps venue integration", "WhatsApp sharing", "RSVP tracking", "2-4 day delivery"]
            }, {
                name: "Premium",
                price: "7,999",
                featured: !0,
                badge: "Most Popular",
                features: ["Everything in Standard", "Custom background music", "Video & livestream embed", "Envelope opening animation", "Animated scroll effects", "Confetti celebrations", "Priority 1-2 day delivery", "Unlimited revisions"]
            }];

            function l() {
                let e = (0, r.useRef)(null);
                return (0, n.L)(() => {
                    let i = e.current;
                    if (!i) return;
                    let t = i.querySelector(".iv-heading");
                    t && a.Ay.from(t.children, {
                        y: 30,
                        opacity: 0,
                        duration: .7,
                        stagger: .12,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: t,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let s = i.querySelectorAll(".iv-price-card");
                    a.Ay.from(s, {
                        y: 40,
                        opacity: 0,
                        scale: .95,
                        duration: .7,
                        stagger: .2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: i.querySelector(".iv-pricing__cards"),
                            start: "top 82%",
                            toggleActions: "play none none none"
                        }
                    });
                    let r = i.querySelector(".iv-price-card__badge");
                    r && a.Ay.from(r, {
                        scale: 0,
                        opacity: 0,
                        duration: .5,
                        ease: "back.out(2)",
                        scrollTrigger: {
                            trigger: r,
                            start: "top 90%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-section iv-pricing",
                    id: "pricing",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-section__inner",
                        children: [(0, s.jsxs)("div", {
                            className: "iv-heading",
                            children: [(0, s.jsx)("h2", {
                                className: "iv-heading__title iv-font-display",
                                children: "Simple, Fair Pricing"
                            }), (0, s.jsx)("p", {
                                className: "iv-heading__sub",
                                children: "No hidden charges. No subscriptions. One-time payment for a lifetime invitation link."
                            })]
                        }), (0, s.jsx)("div", {
                            className: "iv-pricing__cards",
                            children: o.map(e => (0, s.jsxs)("div", {
                                className: "iv-price-card ".concat(e.featured ? "iv-price-card--featured" : ""),
                                children: [e.featured && e.badge && (0, s.jsx)("div", {
                                    className: "iv-price-card__badge",
                                    children: e.badge
                                }), (0, s.jsx)("h3", {
                                    className: "iv-price-card__name",
                                    children: e.name
                                }), (0, s.jsxs)("div", {
                                    className: "iv-price-card__price iv-font-display",
                                    children: [(0, s.jsx)("span", {
                                        className: "iv-price-card__price-currency",
                                        children: "₹"
                                    }), e.price]
                                }), (0, s.jsx)("ul", {
                                    className: "iv-price-card__features",
                                    children: e.features.map(e => (0, s.jsxs)("li", {
                                        className: "iv-price-card__feature",
                                        children: [(0, s.jsx)("svg", {
                                            className: "iv-price-card__check",
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 16 16",
                                            fill: "currentColor",
                                            children: (0, s.jsx)("path", {
                                                d: "M8 0a8 8 0 100 16A8 8 0 008 0zm3.5 6.2l-4 4a.7.7 0 01-1 0l-2-2a.7.7 0 011-1L7 8.7l3.5-3.5a.7.7 0 011 1z"
                                            })
                                        }), e]
                                    }, e))
                                }), (0, s.jsx)("a", {
                                    href: "https://wa.me/919553143929?text=Hi%2C%20I%27m%20interested%20in%20the%20".concat(e.name, "%20plan"),
                                    className: "iv-btn ".concat(e.featured ? "iv-btn--primary" : "iv-btn--secondary"),
                                    style: {
                                        width: "100%",
                                        marginTop: "var(--iv-space-2)"
                                    },
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: "Get Started"
                                })]
                            }, e.name))
                        })]
                    })
                })
            }
        },
        47525: (e, i, t) => {
            "use strict";
            t.d(i, {
                default: () => l
            });
            var s = t(95155),
                r = t(12115),
                n = t(92691),
                a = t(47605),
                o = t(55580);

            function l(e) {
                let {
                    children: i
                } = e, t = (0, r.useRef)(null);
                return (0, r.useEffect)(() => {
                    let e = new n.default({
                        duration: 1.2,
                        easing: e => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
                        touchMultiplier: 2
                    });
                    t.current = e, e.on("scroll", o.u.update), a.Ay.ticker.add(i => {
                        e.raf(1e3 * i)
                    }), a.Ay.ticker.lagSmoothing(0), setTimeout(() => {
                        o.u.refresh()
                    }, 500);
                    let i = () => {
                        o.u.update()
                    };
                    return window.addEventListener("scroll", i, {
                        passive: !0
                    }), () => {
                        window.removeEventListener("scroll", i), a.Ay.ticker.remove(e.raf), e.destroy(), t.current = null
                    }
                }, []), (0, s.jsx)(s.Fragment, {
                    children: i
                })
            }
            a.Ay.registerPlugin(o.u)
        },
        56680: (e, i, t) => {
            "use strict";
            t.d(i, {
                default: () => o
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);

            function o() {
                let e = (0, r.useRef)(null),
                    i = (0, r.useRef)(null),
                    [t, o] = (0, r.useState)(.6),
                    [l, c] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    let e = i.current;
                    if (!e) return;
                    let t = () => o(e.clientWidth / 375);
                    t();
                    let s = new ResizeObserver(t);
                    return s.observe(e), () => s.disconnect()
                }, []), (0, r.useEffect)(() => {
                    let e = setTimeout(() => {
                        c(!0)
                    }, 2500);
                    return () => clearTimeout(e)
                }, []), (0, n.L)(() => {
                    a.Ay.timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from(".iv-hero__badge", {
                        y: 20,
                        opacity: 0,
                        duration: .6,
                        delay: .2
                    }).from(".iv-hero__title", {
                        y: 30,
                        opacity: 0,
                        duration: .7
                    }, "-=0.3").from(".iv-hero__subtitle", {
                        y: 20,
                        opacity: 0,
                        duration: .6
                    }, "-=0.4").from(".iv-hero__cta-group", {
                        y: 20,
                        opacity: 0,
                        duration: .5
                    }, "-=0.3").from(".iv-hero__visual", {
                        x: 40,
                        opacity: 0,
                        duration: .8,
                        ease: "power2.out"
                    }, "-=0.6"), a.Ay.to(".iv-hero__mockup-wrapper", {
                        y: -12,
                        duration: 3,
                        repeat: -1,
                        yoyo: !0,
                        ease: "sine.inOut"
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-hero iv-section",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-hero__inner",
                        children: [(0, s.jsxs)("div", {
                            className: "iv-hero__content",
                            children: [(0, s.jsxs)("div", {
                                className: "iv-hero__badge",
                                children: [(0, s.jsx)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 16 16",
                                    fill: "currentColor",
                                    children: (0, s.jsx)("path", {
                                        d: "M8 1l1.796 3.64L14 5.418l-3 2.924.708 4.13L8 10.579l-3.708 1.893L5 8.342 2 5.418l4.204-.778L8 1z"
                                    })
                                }), "Trusted by couples across India"]
                            }), (0, s.jsxs)("h1", {
                                className: "iv-hero__title iv-font-display",
                                children: ["Digital", " ", (0, s.jsx)("span", {
                                    className: "iv-hero__title-accent",
                                    children: "Wedding Invitations"
                                }), " ", "for Indian Weddings"]
                            }), (0, s.jsx)("p", {
                                className: "iv-hero__subtitle",
                                children: "Personalized digital wedding invitations for Indian couples. Telugu, South Indian & Pan-Indian templates with RSVP tracking, live countdown, photo gallery and venue maps, all in one shareable link."
                            }), (0, s.jsxs)("div", {
                                className: "iv-hero__cta-group",
                                children: [(0, s.jsxs)("a", {
                                    href: "/templates",
                                    className: "iv-btn iv-btn--primary",
                                    children: ["Browse Templates", (0, s.jsx)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 16 16",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: (0, s.jsx)("path", {
                                            d: "M3 8h10M9 4l4 4-4 4"
                                        })
                                    })]
                                }), (0, s.jsx)("a", {
                                    href: "/invitation/traditional-invitation?to=Guest",
                                    className: "iv-btn iv-btn--secondary",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: "See Live Demo"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "iv-hero__visual",
                            children: [(0, s.jsx)("div", {
                                className: "iv-hero__deco iv-hero__deco--ring"
                            }), (0, s.jsx)("div", {
                                className: "iv-hero__deco iv-hero__deco--dots"
                            }), (0, s.jsx)("div", {
                                className: "iv-hero__mockup-wrapper",
                                children: (0, s.jsx)("div", {
                                    className: "iv-hero__phone-frame",
                                    ref: i,
                                    children: (0, s.jsx)("div", {
                                        className: "iv-hero__phone-scaler",
                                        style: {
                                            transform: "scale(".concat(t, ")")
                                        },
                                        children: l ? (0, s.jsx)("iframe", {
                                            src: "/invitation/traditional-invitation?to=Guest&embed=true",
                                            className: "iv-hero__phone-iframe",
                                            title: "Wedding Invitation Preview",
                                            loading: "lazy"
                                        }) : (0, s.jsx)("div", {
                                            className: "iv-hero__phone-iframe",
                                            style: {
                                                background: "#FDF5E6",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }
                                        })
                                    })
                                })
                            })]
                        })]
                    })
                })
            }
        },
        77305: (e, i, t) => {
            Promise.resolve().then(t.t.bind(t, 81356, 23)), Promise.resolve().then(t.bind(t, 24437)), Promise.resolve().then(t.bind(t, 36552)), Promise.resolve().then(t.bind(t, 59184)), Promise.resolve().then(t.bind(t, 85229)), Promise.resolve().then(t.bind(t, 1175)), Promise.resolve().then(t.bind(t, 16536)), Promise.resolve().then(t.bind(t, 98437)), Promise.resolve().then(t.bind(t, 45861)), Promise.resolve().then(t.bind(t, 56680)), Promise.resolve().then(t.bind(t, 26717)), Promise.resolve().then(t.bind(t, 9894)), Promise.resolve().then(t.bind(t, 42478)), Promise.resolve().then(t.bind(t, 47525)), Promise.resolve().then(t.bind(t, 5865)), Promise.resolve().then(t.t.bind(t, 92322, 23)), Promise.resolve().then(t.bind(t, 18001)), Promise.resolve().then(t.bind(t, 17020))
        },
        85229: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => c
            });
            var s = t(95155),
                r = t(12115),
                n = t(39957),
                a = t(47605);
            let o = [{
                feature: "Cost per invite",
                printed: "₹50–200",
                photo: "₹1,000",
                video: "₹4,000",
                myshaadilink: "₹2,999"
            }, {
                feature: "RSVP tracking",
                printed: !1,
                photo: !1,
                video: !1,
                myshaadilink: !0
            }, {
                feature: "Photo gallery",
                printed: !1,
                photo: !1,
                video: !1,
                myshaadilink: !0
            }, {
                feature: "Live countdown",
                printed: !1,
                photo: !1,
                video: !1,
                myshaadilink: !0
            }, {
                feature: "Venue map & directions",
                printed: !1,
                photo: !1,
                video: !1,
                myshaadilink: !0
            }, {
                feature: "Background music",
                printed: !1,
                photo: !1,
                video: !0,
                myshaadilink: !0
            }, {
                feature: "Easy to share",
                printed: !1,
                photo: !0,
                video: !0,
                myshaadilink: !0
            }, {
                feature: "Eco-friendly",
                printed: !1,
                photo: !0,
                video: !0,
                myshaadilink: !0
            }, {
                feature: "Premium look & feel",
                printed: !0,
                photo: !0,
                video: !0,
                myshaadilink: !0
            }, {
                feature: "Personalized guest names",
                printed: !0,
                photo: !1,
                video: !1,
                myshaadilink: !0
            }];

            function l(e) {
                let {
                    value: i
                } = e;
                return "string" == typeof i ? (0, s.jsx)("span", {
                    className: "iv-compare__text",
                    children: i
                }) : i ? (0, s.jsxs)("svg", {
                    className: "iv-compare__check",
                    width: "20",
                    height: "20",
                    viewBox: "0 0 20 20",
                    fill: "none",
                    children: [(0, s.jsx)("circle", {
                        cx: "10",
                        cy: "10",
                        r: "10",
                        fill: "currentColor",
                        opacity: "0.12"
                    }), (0, s.jsx)("path", {
                        d: "M6 10.5l2.5 2.5 5.5-5.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }) : (0, s.jsx)("svg", {
                    className: "iv-compare__cross",
                    width: "20",
                    height: "20",
                    viewBox: "0 0 20 20",
                    fill: "none",
                    children: (0, s.jsx)("path", {
                        d: "M7 7l6 6M13 7l-6 6",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        strokeLinecap: "round"
                    })
                })
            }

            function c() {
                let e = (0, r.useRef)(null);
                return (0, n.L)(() => {
                    let i = e.current;
                    if (!i) return;
                    let t = i.querySelector(".iv-heading");
                    t && a.Ay.from(t.children, {
                        y: 30,
                        opacity: 0,
                        duration: .7,
                        stagger: .12,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: t,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let s = i.querySelectorAll(".iv-compare__row");
                    a.Ay.from(s, {
                        y: 20,
                        opacity: 0,
                        duration: .5,
                        stagger: .06,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: i.querySelector(".iv-compare__table"),
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: e
                }), (0, s.jsx)("section", {
                    className: "iv-section iv-compare",
                    id: "compare",
                    ref: e,
                    children: (0, s.jsxs)("div", {
                        className: "iv-section__inner",
                        children: [(0, s.jsxs)("div", {
                            className: "iv-heading",
                            children: [(0, s.jsx)("h2", {
                                className: "iv-heading__title iv-font-display",
                                children: "How We Compare"
                            }), (0, s.jsx)("p", {
                                className: "iv-heading__sub",
                                children: "See why digital invitations from MyShaadhi Link are the smarter, more beautiful choice for your wedding."
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "iv-compare__table iv-compare__table--4col",
                            children: [(0, s.jsxs)("div", {
                                className: "iv-compare__header",
                                children: [(0, s.jsx)("div", {
                                    className: "iv-compare__feature-col"
                                }), (0, s.jsxs)("div", {
                                    className: "iv-compare__col",
                                    children: [(0, s.jsx)("span", {
                                        className: "iv-compare__col-icon",
                                        children: (0, s.jsxs)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: [(0, s.jsx)("polyline", {
                                                points: "6 9 6 2 18 2 18 9"
                                            }), (0, s.jsx)("path", {
                                                d: "M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"
                                            }), (0, s.jsx)("rect", {
                                                x: "6",
                                                y: "14",
                                                width: "12",
                                                height: "8"
                                            })]
                                        })
                                    }), (0, s.jsx)("span", {
                                        className: "iv-compare__col-label",
                                        children: "Printed Cards"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "iv-compare__col",
                                    children: [(0, s.jsx)("span", {
                                        className: "iv-compare__col-icon",
                                        children: (0, s.jsxs)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: [(0, s.jsx)("rect", {
                                                x: "3",
                                                y: "3",
                                                width: "18",
                                                height: "18",
                                                rx: "2",
                                                ry: "2"
                                            }), (0, s.jsx)("circle", {
                                                cx: "8.5",
                                                cy: "8.5",
                                                r: "1.5"
                                            }), (0, s.jsx)("polyline", {
                                                points: "21 15 16 10 5 21"
                                            })]
                                        })
                                    }), (0, s.jsx)("span", {
                                        className: "iv-compare__col-label",
                                        children: "Photo Invite"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "iv-compare__col",
                                    children: [(0, s.jsx)("span", {
                                        className: "iv-compare__col-icon",
                                        children: (0, s.jsxs)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: [(0, s.jsx)("polygon", {
                                                points: "23 7 16 12 23 17 23 7"
                                            }), (0, s.jsx)("rect", {
                                                x: "1",
                                                y: "5",
                                                width: "15",
                                                height: "14",
                                                rx: "2",
                                                ry: "2"
                                            })]
                                        })
                                    }), (0, s.jsx)("span", {
                                        className: "iv-compare__col-label",
                                        children: "Video Invite"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "iv-compare__col iv-compare__col--highlight",
                                    children: [(0, s.jsx)("span", {
                                        className: "iv-compare__col-icon",
                                        children: (0, s.jsx)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "currentColor",
                                            children: (0, s.jsx)("path", {
                                                d: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"
                                            })
                                        })
                                    }), (0, s.jsx)("span", {
                                        className: "iv-compare__col-label",
                                        children: "MyShaadhi Link"
                                    })]
                                })]
                            }), o.map(e => (0, s.jsxs)("div", {
                                className: "iv-compare__row",
                                children: [(0, s.jsx)("div", {
                                    className: "iv-compare__feature-col",
                                    children: e.feature
                                }), (0, s.jsx)("div", {
                                    className: "iv-compare__cell",
                                    children: (0, s.jsx)(l, {
                                        value: e.printed
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "iv-compare__cell",
                                    children: (0, s.jsx)(l, {
                                        value: e.photo
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "iv-compare__cell",
                                    children: (0, s.jsx)(l, {
                                        value: e.video
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "iv-compare__cell iv-compare__cell--highlight",
                                    children: (0, s.jsx)(l, {
                                        value: e.myshaadilink
                                    })
                                })]
                            }, e.feature))]
                        })]
                    })
                })
            }
        },
        98437: (e, i, t) => {
            "use strict";
            t.r(i), t.d(i, {
                default: () => n
            });
            var s = t(95155);
            let r = [{
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("path", {
                        d: "M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                    }), (0, s.jsx)("circle", {
                        cx: "8.5",
                        cy: "7",
                        r: "4"
                    }), (0, s.jsx)("line", {
                        x1: "20",
                        y1: "8",
                        x2: "20",
                        y2: "14"
                    }), (0, s.jsx)("line", {
                        x1: "23",
                        y1: "11",
                        x2: "17",
                        y2: "11"
                    })]
                }),
                title: "RSVP Tracking",
                desc: "Real-time attendance updates. Know exactly who's coming."
            }, {
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("rect", {
                        x: "3",
                        y: "3",
                        width: "18",
                        height: "18",
                        rx: "2",
                        ry: "2"
                    }), (0, s.jsx)("circle", {
                        cx: "8.5",
                        cy: "8.5",
                        r: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M21 15l-5-5L5 21"
                    })]
                }),
                title: "Photo Gallery",
                desc: "Showcase up to 10 photos in a beautiful lightbox."
            }, {
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                    }), (0, s.jsx)("polyline", {
                        points: "12 6 12 12 16 14"
                    })]
                }),
                title: "Live Countdown",
                desc: "Real-time timer ticking down to your big day."
            }, {
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("path", {
                        d: "M9 18V5l12-2v13"
                    }), (0, s.jsx)("circle", {
                        cx: "6",
                        cy: "18",
                        r: "3"
                    }), (0, s.jsx)("circle", {
                        cx: "18",
                        cy: "16",
                        r: "3"
                    })]
                }),
                title: "Background Music",
                desc: "Custom music that plays when guests open your invite."
            }, {
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("path", {
                        d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
                    }), (0, s.jsx)("circle", {
                        cx: "12",
                        cy: "10",
                        r: "3"
                    })]
                }),
                title: "Venue Maps",
                desc: "One-tap Google Maps navigation for your guests."
            }, {
                icon: (0, s.jsxs)("svg", {
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, s.jsx)("polygon", {
                        points: "23 7 16 12 23 17 23 7"
                    }), (0, s.jsx)("rect", {
                        x: "1",
                        y: "5",
                        width: "15",
                        height: "14",
                        rx: "2",
                        ry: "2"
                    })]
                }),
                title: "Video & Livestream",
                desc: "Embed videos and livestream links for remote guests."
            }];

            function n() {
                return (0, s.jsx)("section", {
                    className: "iv-feat-v2",
                    id: "features",
                    children: (0, s.jsxs)("div", {
                        className: "iv-feat-v2__inner",
                        children: [(0, s.jsx)("div", {
                            className: "iv-feat-v2__header",
                            children: (0, s.jsxs)("h2", {
                                className: "iv-feat-v2__title iv-font-display",
                                children: ["Features That Make Your Invitation ", (0, s.jsx)("span", {
                                    children: "Unforgettable"
                                })]
                            })
                        }), (0, s.jsx)("div", {
                            className: "iv-feat-v2__grid",
                            children: r.map(e => (0, s.jsxs)("div", {
                                className: "iv-feat-v2__card",
                                children: [(0, s.jsx)("div", {
                                    className: "iv-feat-v2__icon",
                                    children: e.icon
                                }), (0, s.jsx)("h3", {
                                    className: "iv-feat-v2__card-title",
                                    children: e.title
                                }), (0, s.jsx)("p", {
                                    className: "iv-feat-v2__card-desc",
                                    children: e.desc
                                })]
                            }, e.title))
                        })]
                    })
                })
            }
        }
    },
    e => {
        e.O(0, [3445, 5592, 1356, 9230, 5427, 6976, 8441, 1255, 7358], () => e(e.s = 77305)), _N_E = e.O()
    }
]);