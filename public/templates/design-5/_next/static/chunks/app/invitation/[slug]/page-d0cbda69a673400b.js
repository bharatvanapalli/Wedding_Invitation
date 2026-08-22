(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5480], {
        102: () => {},
        681: () => {},
        2004: () => {},
        2396: () => {},
        2869: () => {},
        4791: () => {},
        4826: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => P
            });
            var r = t(95155);
            t(77340);
            var a = t(12115),
                s = t(19882),
                i = t(62994);
            t(15051);
            var o = t(15239);

            function l(e) {
                let {
                    groomName: n,
                    brideName: t,
                    onOpen: s
                } = e, [i, l] = (0, a.useState)(0);
                (0, a.useEffect)(() => {
                    let e = setTimeout(() => l(1), 2200),
                        n = setTimeout(() => l(2), 3200);
                    return () => {
                        clearTimeout(e), clearTimeout(n)
                    }
                }, []);
                let c = (0, a.useCallback)(() => {
                    l(3), setTimeout(s, 650)
                }, [s]);
                return (0, r.jsxs)("div", {
                    className: "cl-kolam".concat(i >= 3 ? " cl-kolam--exiting" : ""),
                    role: "dialog",
                    "aria-label": "Wedding invitation cover",
                    children: [(0, r.jsx)("div", {
                        className: "cl-kolam__mandala".concat(i >= 0 ? " cl-kolam__mandala--animate" : "").concat(i >= 1 ? " cl-kolam__mandala--visible" : ""),
                        children: (0, r.jsx)(o.default, {
                            src: "/assets/classic/florals/gold-lotus.png",
                            alt: "Decorative kolam mandala",
                            width: 280,
                            height: 280,
                            priority: !0,
                            style: {
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                            }
                        })
                    }), (0, r.jsxs)("h2", {
                        className: "cl-kolam__names cl-font-heading".concat(i >= 1 ? " cl-kolam__names--visible" : ""),
                        children: [n, " & ", t]
                    }), (0, r.jsx)("button", {
                        className: "cl-kolam__cta cl-font-label".concat(i >= 2 ? " cl-kolam__cta--visible" : ""),
                        onClick: c,
                        "aria-label": "Open the wedding invitation",
                        children: "Open Invitation"
                    })]
                })
            }
            t(31269);
            var c = t(39957),
                d = t(47605);

            function p(e) {
                let {
                    guestName: n
                } = e, {
                    coupleDetails: t,
                    weddingDetails: i
                } = (0, s.d)(), l = (0, a.useRef)(null), p = (null == t ? void 0 : t.groomFirstName) || "Groom", u = (null == t ? void 0 : t.brideFirstName) || "Bride", m = (null == i ? void 0 : i.blessingText) || "", h = m.length <= 60, g = h && m || "|| Sri Ganeshaya Namah ||", _ = h ? "" : m, v = (null == i ? void 0 : i.weddingDateDisplay) || "", y = (null == i ? void 0 : i.venueCity) || "";
                return (0, c.L)(() => {
                    let e = d.Ay.timeline({
                        defaults: {
                            ease: "power2.out"
                        }
                    });
                    e.from(".cl-hero__blessing", {
                        opacity: 0,
                        y: -20,
                        duration: .7,
                        delay: .3
                    }), e.from(".cl-hero__ganesha", {
                        opacity: 0,
                        y: -15,
                        duration: .6
                    }, "-=0.4"), e.from(".cl-hero__content .cl-gold-line", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .7
                    }, "-=0.3"), _ && e.from(".cl-hero__preamble", {
                        opacity: 0,
                        y: 15,
                        duration: .6
                    }, "-=0.2"), n && e.from(".cl-hero__guest", {
                        opacity: 0,
                        y: 15,
                        duration: .6
                    }, "-=0.2"), e.from(".cl-hero__formal", {
                        opacity: 0,
                        y: 15,
                        duration: .5
                    }, "-=0.2"), e.from(".cl-hero__name, .cl-hero__ampersand", {
                        opacity: 0,
                        y: 30,
                        duration: .8,
                        stagger: .15
                    }, "-=0.2"), e.from(".cl-hero__invite-text", {
                        opacity: 0,
                        y: 20,
                        duration: .6
                    }, "-=0.3"), e.from(".cl-hero__date", {
                        opacity: 0,
                        y: 20,
                        duration: .6
                    }, "-=0.2"), e.from(".cl-hero__city", {
                        opacity: 0,
                        duration: .5
                    }, "-=0.3")
                }, {
                    scope: l
                }), (0, r.jsxs)("section", {
                    className: "cl-hero",
                    ref: l,
                    children: [(0, r.jsxs)("div", {
                        className: "cl-hero__bg",
                        children: [(0, r.jsx)(o.default, {
                            src: "/assets/classic/backgrounds/temple-corridor.jpg",
                            alt: "",
                            fill: !0,
                            priority: !0,
                            sizes: "100vw",
                            className: "cl-hero__bg-image"
                        }), (0, r.jsx)("div", {
                            className: "cl-hero__bg-overlay"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "cl-hero__toran",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(o.default, {
                            src: "/assets/classic/florals/marigold-toran.png",
                            alt: "",
                            width: 1200,
                            height: 64,
                            className: "cl-hero__toran-img",
                            priority: !0,
                            unoptimized: !0
                        })
                    }), (0, r.jsx)(o.default, {
                        src: "/assets/classic/florals/banana-leaf-emerald.png",
                        alt: "",
                        width: 220,
                        height: 220,
                        className: "cl-hero__leaf cl-hero__leaf--tl",
                        "aria-hidden": "true",
                        unoptimized: !0
                    }), (0, r.jsx)(o.default, {
                        src: "/assets/classic/florals/banana-leaf-emerald.png",
                        alt: "",
                        width: 220,
                        height: 220,
                        className: "cl-hero__leaf cl-hero__leaf--tr",
                        "aria-hidden": "true",
                        unoptimized: !0
                    }), (0, r.jsxs)("div", {
                        className: "cl-hero__content",
                        children: [(0, r.jsx)("p", {
                            className: "cl-hero__blessing cl-font-formal",
                            children: g
                        }), (0, r.jsx)(o.default, {
                            src: "/assets/classic/cultural/ganesha-gold.png",
                            alt: "Lord Ganesha",
                            width: 96,
                            height: 118,
                            className: "cl-hero__ganesha",
                            unoptimized: !0
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), _ && (0, r.jsx)("p", {
                            className: "cl-hero__preamble cl-font-formal",
                            children: _
                        }), n && (0, r.jsxs)("p", {
                            className: "cl-hero__guest cl-font-body",
                            children: ["Dear ", n, ","]
                        }), (0, r.jsx)("p", {
                            className: "cl-hero__formal cl-font-label",
                            children: "Together with their families"
                        }), (0, r.jsxs)("div", {
                            className: "cl-hero__names",
                            children: [(0, r.jsx)("span", {
                                className: "cl-hero__name cl-font-heading",
                                children: p
                            }), (0, r.jsx)("span", {
                                className: "cl-hero__ampersand cl-font-heading",
                                children: "&"
                            }), (0, r.jsx)("span", {
                                className: "cl-hero__name cl-font-heading",
                                children: u
                            })]
                        }), (0, r.jsx)("p", {
                            className: "cl-hero__invite-text cl-font-formal",
                            children: "cordially invite you to celebrate their wedding"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), v && (0, r.jsx)("div", {
                            className: "cl-hero__date cl-font-label",
                            children: v
                        }), y && (0, r.jsx)("p", {
                            className: "cl-hero__city cl-font-body",
                            children: y
                        })]
                    })]
                })
            }
            t(62889);
            var u = t(55580);

            function m() {
                var e, n, t, i, l, p;
                let {
                    coupleDetails: u
                } = (0, s.d)(), m = (0, a.useRef)(null), h = (null == u ? void 0 : u.groomFullName) || (null == u ? void 0 : u.groomFirstName) || "Groom", g = (null == u ? void 0 : u.brideFullName) || (null == u ? void 0 : u.brideFirstName) || "Bride", _ = null == u || null == (n = u.groomPhoto) || null == (e = n.node) ? void 0 : e.sourceUrl, v = null == u || null == (i = u.bridePhoto) || null == (t = i.node) ? void 0 : t.sourceUrl, y = (null == u ? void 0 : u.groomParentLabel) || "Son of", f = (null == u ? void 0 : u.brideParentLabel) || "Daughter of", x = (null == u ? void 0 : u.groomParents) || "", b = (null == u ? void 0 : u.brideParents) || "";
                return (0, c.L)(() => {
                    let e = {
                        trigger: m.current,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    };
                    d.Ay.from(".cl-couple__heading", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 30,
                        duration: .8,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-couple .cl-gold-line", {
                        scrollTrigger: e,
                        scaleX: 0,
                        opacity: 0,
                        duration: .7,
                        delay: .2,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-couple__card--groom", {
                        scrollTrigger: e,
                        opacity: 0,
                        x: -50,
                        duration: .8,
                        delay: .3,
                        ease: "power3.out"
                    }), d.Ay.from(".cl-couple__ampersand", {
                        scrollTrigger: e,
                        opacity: 0,
                        scale: .5,
                        duration: .6,
                        delay: .5,
                        ease: "back.out(1.5)"
                    }), d.Ay.from(".cl-couple__card--bride", {
                        scrollTrigger: e,
                        opacity: 0,
                        x: 50,
                        duration: .8,
                        delay: .4,
                        ease: "power3.out"
                    }), d.Ay.from(".cl-couple__parent-label, .cl-couple__parents", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 15,
                        duration: .5,
                        delay: .6,
                        stagger: .1,
                        ease: "power2.out"
                    })
                }, {
                    scope: m
                }), (0, r.jsxs)("section", {
                    className: "cl-couple cl-section",
                    ref: m,
                    children: [(0, r.jsx)("div", {
                        className: "cl-couple__glow cl-glow",
                        "aria-hidden": "true"
                    }), (0, r.jsxs)("div", {
                        className: "cl-section-inner",
                        style: {
                            textAlign: "center"
                        },
                        children: [(0, r.jsx)("h2", {
                            className: "cl-couple__heading cl-font-heading",
                            children: "About the Couple"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), (0, r.jsxs)("div", {
                            className: "cl-couple__cards",
                            children: [(0, r.jsxs)("div", {
                                className: "cl-couple__card cl-couple__card--groom",
                                children: [(0, r.jsxs)("div", {
                                    className: "cl-couple__photo-wrap",
                                    children: [(0, r.jsx)("div", {
                                        className: "cl-couple__wreath",
                                        children: (0, r.jsx)(o.default, {
                                            src: "/assets/classic/florals/marigold-wreath.png",
                                            alt: "",
                                            width: 200,
                                            height: 200,
                                            className: "cl-couple__wreath-img"
                                        })
                                    }), (0, r.jsx)("div", {
                                        className: "cl-couple__photo",
                                        children: _ ? (0, r.jsx)(o.default, {
                                            src: _,
                                            alt: h,
                                            width: 160,
                                            height: 160,
                                            className: "cl-couple__photo-img"
                                        }) : (0, r.jsx)("div", {
                                            className: "cl-couple__photo-placeholder cl-font-heading",
                                            children: (null == u || null == (l = u.groomFirstName) ? void 0 : l.charAt(0)) || "G"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "cl-couple__name cl-font-heading",
                                    children: h
                                }), x && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("p", {
                                        className: "cl-couple__parent-label cl-font-label",
                                        children: y
                                    }), (0, r.jsx)("p", {
                                        className: "cl-couple__parents cl-font-formal",
                                        children: x
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "cl-couple__ampersand cl-font-heading",
                                children: "&"
                            }), (0, r.jsxs)("div", {
                                className: "cl-couple__card cl-couple__card--bride",
                                children: [(0, r.jsxs)("div", {
                                    className: "cl-couple__photo-wrap",
                                    children: [(0, r.jsx)("div", {
                                        className: "cl-couple__wreath",
                                        children: (0, r.jsx)(o.default, {
                                            src: "/assets/classic/florals/marigold-wreath.png",
                                            alt: "",
                                            width: 200,
                                            height: 200,
                                            className: "cl-couple__wreath-img"
                                        })
                                    }), (0, r.jsx)("div", {
                                        className: "cl-couple__photo",
                                        children: v ? (0, r.jsx)(o.default, {
                                            src: v,
                                            alt: g,
                                            width: 160,
                                            height: 160,
                                            className: "cl-couple__photo-img"
                                        }) : (0, r.jsx)("div", {
                                            className: "cl-couple__photo-placeholder cl-font-heading",
                                            children: (null == u || null == (p = u.brideFirstName) ? void 0 : p.charAt(0)) || "B"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "cl-couple__name cl-font-heading",
                                    children: g
                                }), b && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("p", {
                                        className: "cl-couple__parent-label cl-font-label",
                                        children: f
                                    }), (0, r.jsx)("p", {
                                        className: "cl-couple__parents cl-font-formal",
                                        children: b
                                    })]
                                })]
                            })]
                        })]
                    })]
                })
            }
            d.Ay.registerPlugin(u.u), t(72746);
            var h = t(43711);

            function g() {
                let {
                    events: e
                } = (0, s.d)(), n = (0, a.useRef)(null), t = (0, h.xm)(e);
                if ((0, c.L)(() => {
                        let e = {
                            trigger: n.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        };
                        d.Ay.from(".cl-events__lamp", {
                            scrollTrigger: e,
                            opacity: 0,
                            y: -15,
                            scale: .8,
                            duration: .6,
                            ease: "power2.out"
                        }), d.Ay.from(".cl-events__heading", {
                            scrollTrigger: e,
                            opacity: 0,
                            y: 30,
                            duration: .8,
                            delay: .1,
                            ease: "power2.out"
                        }), d.Ay.from(".cl-events__card", {
                            scrollTrigger: e,
                            opacity: 0,
                            y: 25,
                            duration: .6,
                            delay: .3,
                            stagger: .12,
                            ease: "power2.out"
                        })
                    }, {
                        scope: n
                    }), 0 === t.length) return null;
                let i = t.length >= 4;
                return (0, r.jsx)("section", {
                    className: "cl-events cl-section",
                    ref: n,
                    children: (0, r.jsxs)("div", {
                        className: "cl-section-inner",
                        style: {
                            textAlign: "center"
                        },
                        children: [(0, r.jsx)(o.default, {
                            src: "/assets/classic/icons/brass-diya-kerala.png",
                            alt: "",
                            width: 40,
                            height: 40,
                            className: "cl-events__lamp"
                        }), (0, r.jsx)("h2", {
                            className: "cl-events__heading cl-font-heading",
                            children: "Celebrations"
                        }), (0, r.jsx)("p", {
                            className: "cl-events__subtext cl-font-label",
                            children: "Join us for the following ceremonies"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), (0, r.jsx)("div", {
                            className: "cl-events__cards".concat(i ? " cl-events__cards--grid" : ""),
                            children: t.map((e, n) => (0, r.jsxs)("div", {
                                className: "cl-events__card",
                                children: [(0, r.jsx)("h3", {
                                    className: "cl-events__event-name cl-font-heading",
                                    children: e.name
                                }), (0, r.jsxs)("div", {
                                    className: "cl-events__event-datetime cl-font-body",
                                    children: [e.date && (0, r.jsx)("span", {
                                        className: "cl-events__event-date",
                                        children: e.date
                                    }), e.time && (0, r.jsx)("span", {
                                        className: "cl-events__event-time",
                                        children: e.time
                                    })]
                                }), e.venue && (0, r.jsx)("p", {
                                    className: "cl-events__event-venue cl-font-formal",
                                    children: e.venue
                                }), e.mapLink && (0, r.jsx)("a", {
                                    href: e.mapLink,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "cl-events__event-directions cl-font-label",
                                    children: "Get Directions →"
                                })]
                            }, n))
                        })]
                    })
                })
            }
            d.Ay.registerPlugin(u.u), t(25766);
            var _ = t(36117),
                v = t.n(_);

            function y(e) {
                let n = v()(),
                    t = v()(e).diff(n, "second");
                if (t <= 0) return {
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                };
                let r = Math.floor(t / 86400),
                    a = Math.floor(t % 86400 / 3600);
                return {
                    days: r,
                    hours: a,
                    minutes: Math.floor(t % 3600 / 60),
                    seconds: t % 60
                }
            }

            function f() {
                let {
                    weddingDetails: e
                } = (0, s.d)(), n = (0, a.useRef)(null), t = (0, a.useRef)(null), i = (0, h.Rz)(null == e ? void 0 : e.weddingDate, null == e ? void 0 : e.weddingTime), l = (0, h.Sb)(null == e ? void 0 : e.weddingDate, "short"), [p, u] = (0, a.useState)(() => y(i));
                (0, a.useEffect)(() => {
                    if (!(null == e ? void 0 : e.weddingDate)) return;
                    let n = setInterval(() => {
                        u(y(i))
                    }, 1e3);
                    return () => clearInterval(n)
                }, [i, null == e ? void 0 : e.weddingDate]), (0, c.L)(() => {
                    if (!n.current || !t.current) return;
                    let e = d.Ay.timeline({
                        scrollTrigger: {
                            trigger: n.current,
                            start: "top top",
                            end: "+=150%",
                            pin: !0,
                            scrub: .5
                        }
                    });
                    e.fromTo(".cl-countdown__lamp", {
                        scale: .6,
                        opacity: 0
                    }, {
                        scale: 1,
                        opacity: 1,
                        duration: .15,
                        ease: "power2.out"
                    }, 0), e.fromTo(".cl-countdown__heading", {
                        y: 30,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .1,
                        ease: "power2.out"
                    }, .15), e.fromTo(".cl-countdown__subtext", {
                        y: 20,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .05,
                        ease: "power2.out"
                    }, .25), e.fromTo(".cl-countdown__box", {
                        scale: .6,
                        opacity: 0
                    }, {
                        scale: 1,
                        opacity: 1,
                        duration: .08,
                        stagger: .06,
                        ease: "back.out(1.4)"
                    }, .3), e.fromTo(".cl-countdown__date", {
                        y: 15,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .1,
                        ease: "power2.out"
                    }, .65), e.to(t.current, {
                        y: -25,
                        duration: .25,
                        ease: "power1.in"
                    }, .75)
                }, {
                    scope: n
                });
                let m = e => String(e).padStart(2, "0");
                return (0, r.jsxs)("section", {
                    className: "cl-countdown",
                    ref: n,
                    children: [(0, r.jsx)("div", {
                        className: "cl-countdown__bg",
                        children: (0, r.jsx)(o.default, {
                            src: "/assets/classic/backgrounds/diya-lamps-warm.jpg",
                            alt: "",
                            fill: !0,
                            className: "cl-countdown__bg-img",
                            priority: !1
                        })
                    }), (0, r.jsx)("div", {
                        className: "cl-countdown__overlay"
                    }), (0, r.jsx)("div", {
                        className: "cl-countdown__glow"
                    }), (0, r.jsx)("div", {
                        className: "cl-scene__blend-top"
                    }), (0, r.jsx)("div", {
                        className: "cl-scene__blend-bottom"
                    }), (0, r.jsxs)("div", {
                        className: "cl-countdown__content",
                        ref: t,
                        children: [(0, r.jsx)(o.default, {
                            src: "/assets/classic/cultural/rangoli-diya-lineart.png",
                            alt: "",
                            width: 48,
                            height: 48,
                            className: "cl-countdown__lamp",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("h2", {
                            className: "cl-countdown__heading cl-font-heading",
                            children: "Shubh Muhurtham"
                        }), (0, r.jsx)("p", {
                            className: "cl-countdown__subtext cl-font-label",
                            children: "The auspicious moment awaits"
                        }), (0, r.jsxs)("div", {
                            className: "cl-countdown__timer",
                            children: [(0, r.jsxs)("div", {
                                className: "cl-countdown__box",
                                children: [(0, r.jsx)("span", {
                                    className: "cl-countdown__number cl-font-heading",
                                    children: m(p.days)
                                }), (0, r.jsx)("span", {
                                    className: "cl-countdown__label cl-font-label",
                                    children: "Days"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "cl-countdown__box",
                                children: [(0, r.jsx)("span", {
                                    className: "cl-countdown__number cl-font-heading",
                                    children: m(p.hours)
                                }), (0, r.jsx)("span", {
                                    className: "cl-countdown__label cl-font-label",
                                    children: "Hours"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "cl-countdown__box",
                                children: [(0, r.jsx)("span", {
                                    className: "cl-countdown__number cl-font-heading",
                                    children: m(p.minutes)
                                }), (0, r.jsx)("span", {
                                    className: "cl-countdown__label cl-font-label",
                                    children: "Mins"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "cl-countdown__box",
                                children: [(0, r.jsx)("span", {
                                    className: "cl-countdown__number cl-font-heading",
                                    children: m(p.seconds)
                                }), (0, r.jsx)("span", {
                                    className: "cl-countdown__label cl-font-label",
                                    children: "Secs"
                                })]
                            })]
                        }), l && (0, r.jsx)("div", {
                            className: "cl-countdown__date cl-font-label",
                            children: l
                        })]
                    })]
                })
            }
            d.Ay.registerPlugin(u.u), t(77753);
            var x = t(79316);

            function b() {
                let e = (0, s.d)(),
                    n = (0, h.GP)(e.gallery),
                    t = (0, a.useRef)(null),
                    [i, l] = (0, a.useState)(-1);
                if ((0, c.L)(() => {
                        if (0 === n.length) return;
                        let e = {
                            trigger: t.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        };
                        d.Ay.from(".cl-gallery__heading", {
                            scrollTrigger: e,
                            opacity: 0,
                            y: 30,
                            duration: .8,
                            ease: "power2.out"
                        }), d.Ay.from(".cl-gallery .cl-gold-line", {
                            scrollTrigger: e,
                            scaleX: 0,
                            opacity: 0,
                            duration: .7,
                            delay: .2,
                            ease: "power2.out"
                        }), d.Ay.from(".cl-gallery__item", {
                            scrollTrigger: e,
                            opacity: 0,
                            y: 30,
                            duration: .6,
                            delay: .3,
                            stagger: {
                                each: .08,
                                from: "start"
                            },
                            ease: "power2.out"
                        })
                    }, {
                        scope: t,
                        dependencies: [n.length]
                    }), 0 === n.length) return null;
                let p = n.length >= 5;
                return (0, r.jsxs)("section", {
                    className: "cl-gallery cl-section",
                    ref: t,
                    children: [(0, r.jsxs)("div", {
                        className: "cl-section-inner",
                        style: {
                            textAlign: "center",
                            maxWidth: n.length >= 5 ? 900 : void 0
                        },
                        children: [(0, r.jsx)("h2", {
                            className: "cl-gallery__heading cl-font-heading",
                            children: "Captured Moments"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), (0, r.jsx)("div", {
                            className: "cl-gallery__grid".concat(p ? " cl-gallery__grid--wide" : ""),
                            children: n.map((e, n) => (0, r.jsx)("div", {
                                className: "cl-gallery__item",
                                onClick: () => l(n),
                                role: "button",
                                tabIndex: 0,
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && l(n)
                                },
                                children: (0, r.jsx)(o.default, {
                                    src: e,
                                    alt: "Gallery photo ".concat(n + 1),
                                    width: 400,
                                    height: 400,
                                    className: "cl-gallery__item-img"
                                })
                            }, n))
                        })]
                    }), (0, r.jsx)(x.Ay, {
                        open: i >= 0,
                        close: () => l(-1),
                        index: i,
                        slides: n.map(e => ({
                            src: e
                        }))
                    })]
                })
            }

            function j() {
                let {
                    venue: e
                } = (0, s.d)(), n = (0, a.useRef)(null);
                return ((0, c.L)(() => {
                    let e = {
                        trigger: n.current,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    };
                    d.Ay.from(".cl-venue__icon", {
                        scrollTrigger: e,
                        opacity: 0,
                        scale: .6,
                        duration: .6,
                        ease: "back.out(1.4)"
                    }), d.Ay.from(".cl-venue__heading", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 30,
                        duration: .8,
                        delay: .1,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-venue__name, .cl-venue__address", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 20,
                        duration: .6,
                        delay: .3,
                        stagger: .1,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-venue__map-wrap", {
                        scrollTrigger: e,
                        opacity: 0,
                        scale: .9,
                        y: 30,
                        duration: .8,
                        delay: .5,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-venue__cta", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 15,
                        duration: .5,
                        delay: .7,
                        ease: "power2.out"
                    })
                }, {
                    scope: n
                }), (null == e ? void 0 : e.venueName) || (null == e ? void 0 : e.venueMapEmbed)) ? (0, r.jsx)("section", {
                    className: "cl-venue cl-section",
                    ref: n,
                    children: (0, r.jsxs)("div", {
                        className: "cl-section-inner",
                        style: {
                            textAlign: "center",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, r.jsx)(o.default, {
                            src: "/assets/classic/icons/kalash-pot.png",
                            alt: "",
                            width: 40,
                            height: 40,
                            className: "cl-venue__icon",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("h2", {
                            className: "cl-venue__heading cl-font-heading",
                            children: "Venue"
                        }), (0, r.jsx)("p", {
                            className: "cl-venue__subtext cl-font-label",
                            children: "Find your way to us"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), (null == e ? void 0 : e.venueName) && (0, r.jsx)("h3", {
                            className: "cl-venue__name cl-font-heading",
                            children: e.venueName
                        }), (null == e ? void 0 : e.venueAddress) && (0, r.jsx)("p", {
                            className: "cl-venue__address cl-font-formal",
                            children: e.venueAddress
                        }), (null == e ? void 0 : e.venueMapEmbed) && (0, r.jsx)("div", {
                            className: "cl-venue__map-wrap",
                            children: (0, r.jsx)("iframe", {
                                className: "cl-venue__map",
                                src: e.venueMapEmbed,
                                allowFullScreen: !0,
                                loading: "lazy",
                                referrerPolicy: "no-referrer-when-downgrade",
                                title: "Wedding venue location"
                            })
                        }), (null == e ? void 0 : e.venueDirectionsUrl) && (0, r.jsx)("a", {
                            href: e.venueDirectionsUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "cl-venue__cta cl-font-label",
                            children: "Get Directions →"
                        })]
                    })
                }) : null
            }
            t(89159), d.Ay.registerPlugin(u.u), t(80738), d.Ay.registerPlugin(u.u), t(19866);
            var w = t(61817),
                N = t(71708);

            function k() {
                let {
                    rsvpSettings: e,
                    slug: n,
                    events: t
                } = (0, s.d)(), i = (0, a.useRef)(null), [o, l] = (0, a.useState)(null), [p, u] = (0, a.useState)(""), [m, h] = (0, a.useState)("1"), [g, _] = (0, a.useState)("0"), [v, y] = (0, a.useState)([]), [f, x] = (0, a.useState)(""), [b, j] = (0, a.useState)(!1), [k, C] = (0, a.useState)(!1), [A, S] = (0, a.useState)(""), T = t ? Array.from({
                    length: 8
                }, (e, n) => n + 1).filter(e => t["event".concat(e, "Enabled")]).map(e => ({
                    id: "event".concat(e),
                    name: t["event".concat(e, "Name")] || "",
                    date: t["event".concat(e, "Date")] || ""
                })).filter(e => e.name.trim()) : [], L = !0 === o && T.length > 1;
                (0, c.L)(() => {
                    let e = {
                        trigger: i.current,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    };
                    d.Ay.from(".cl-rsvp__heading", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 30,
                        duration: .8,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-rsvp__subtext", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 20,
                        duration: .6,
                        delay: .1,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-rsvp .cl-gold-line", {
                        scrollTrigger: e,
                        scaleX: 0,
                        opacity: 0,
                        duration: .7,
                        delay: .2,
                        ease: "power2.out"
                    }), d.Ay.from(".cl-rsvp__form > *", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 25,
                        duration: .6,
                        delay: .3,
                        stagger: .1,
                        ease: "power2.out"
                    })
                }, {
                    scope: i
                });
                let z = async t => {
                    if (t.preventDefault(), !(null == e ? void 0 : e.rsvpEmail)) return;
                    C(!0), S("");
                    let r = await (0, w.A)({
                        rsvpEmail: e.rsvpEmail,
                        rsvpSubject: e.rsvpSubject || "Wedding RSVP",
                        invitationSlug: n,
                        formData: {
                            name: p,
                            attending: !0 === o,
                            adults: m,
                            kids: g,
                            events: L ? v.map(e => {
                                var n, t;
                                return null != (t = null == (n = T.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                            }) : void 0,
                            message: f || void 0
                        }
                    });
                    if (C(!1), !r.success) return void S(r.error || "Something went wrong. Please try again.");
                    j(!0), (0, N.default)({
                        particleCount: 100,
                        spread: 70,
                        origin: {
                            y: .6
                        },
                        colors: ["#C9A84C", "#E2CC7E", "#6B2D3E", "#F5ECD7", "#FFD700"]
                    })
                };
                return (0, r.jsxs)("section", {
                    className: "cl-rsvp cl-section",
                    ref: i,
                    children: [(0, r.jsx)("div", {
                        className: "cl-rsvp__glow cl-glow",
                        "aria-hidden": "true"
                    }), (0, r.jsxs)("div", {
                        className: "cl-section-inner",
                        style: {
                            textAlign: "center"
                        },
                        children: [(0, r.jsx)("h2", {
                            className: "cl-rsvp__heading cl-font-heading",
                            children: "Will You Join Us?"
                        }), (0, r.jsx)("p", {
                            className: "cl-rsvp__subtext cl-font-formal",
                            children: "We would be honoured by your presence"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), b ? (0, r.jsxs)("div", {
                            className: "cl-rsvp__success",
                            children: [(0, r.jsx)("div", {
                                className: "cl-rsvp__success-icon",
                                children: (0, r.jsx)("svg", {
                                    width: "28",
                                    height: "28",
                                    viewBox: "0 0 28 28",
                                    fill: "none",
                                    children: (0, r.jsx)("path", {
                                        d: "M6 14L12 20L22 8",
                                        stroke: "var(--cl-wine)",
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                })
                            }), (0, r.jsx)("p", {
                                className: "cl-rsvp__success-text cl-font-heading",
                                children: "Thank you for your response!"
                            })]
                        }) : (0, r.jsxs)("form", {
                            className: "cl-rsvp__form",
                            onSubmit: z,
                            children: [(0, r.jsxs)("div", {
                                className: "cl-rsvp__attendance",
                                children: [(0, r.jsx)("button", {
                                    type: "button",
                                    className: "cl-rsvp__attendance-btn".concat(!0 === o ? " cl-rsvp__attendance-btn--active" : ""),
                                    onClick: () => l(!0),
                                    children: "Joyfully Accept"
                                }), (0, r.jsx)("button", {
                                    type: "button",
                                    className: "cl-rsvp__attendance-btn".concat(!1 === o ? " cl-rsvp__attendance-btn--active" : ""),
                                    onClick: () => l(!1),
                                    children: "Respectfully Decline"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "cl-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "cl-rsvp__label cl-font-label",
                                    children: "Your Name"
                                }), (0, r.jsx)("input", {
                                    type: "text",
                                    className: "cl-rsvp__input",
                                    placeholder: "Enter your full name",
                                    value: p,
                                    onChange: e => u(e.target.value),
                                    required: !0
                                })]
                            }), !0 === o && (0, r.jsxs)(r.Fragment, {
                                children: [L && (0, r.jsxs)("div", {
                                    className: "cl-rsvp__field",
                                    children: [(0, r.jsx)("label", {
                                        className: "cl-rsvp__label cl-font-label",
                                        children: "Events You'll Attend"
                                    }), (0, r.jsx)("div", {
                                        className: "cl-rsvp__events",
                                        children: T.map(e => {
                                            let n = v.includes(e.id);
                                            return (0, r.jsxs)("label", {
                                                className: "cl-rsvp__event-item".concat(n ? " is-selected" : ""),
                                                children: [(0, r.jsx)("input", {
                                                    type: "checkbox",
                                                    checked: n,
                                                    onChange: () => {
                                                        var n;
                                                        return n = e.id, void y(e => e.includes(n) ? e.filter(e => e !== n) : [...e, n])
                                                    },
                                                    className: "cl-rsvp__event-check"
                                                }), (0, r.jsx)("span", {
                                                    className: "cl-rsvp__event-tick",
                                                    "aria-hidden": "true",
                                                    children: n && (0, r.jsx)("svg", {
                                                        width: "10",
                                                        height: "8",
                                                        viewBox: "0 0 10 8",
                                                        fill: "none",
                                                        children: (0, r.jsx)("path", {
                                                            d: "M1 4L3.8 7L9 1",
                                                            stroke: "var(--cl-wine)",
                                                            strokeWidth: "1.8",
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round"
                                                        })
                                                    })
                                                }), (0, r.jsx)("span", {
                                                    className: "cl-rsvp__event-name",
                                                    children: e.name
                                                }), e.date && (0, r.jsx)("span", {
                                                    className: "cl-rsvp__event-date",
                                                    children: e.date
                                                })]
                                            }, e.id)
                                        })
                                    })]
                                }), (0, r.jsxs)("div", {
                                    className: "cl-rsvp__guest-row",
                                    children: [(0, r.jsxs)("div", {
                                        className: "cl-rsvp__field",
                                        children: [(0, r.jsx)("label", {
                                            className: "cl-rsvp__label cl-font-label",
                                            children: "Adults"
                                        }), (0, r.jsx)("select", {
                                            className: "cl-rsvp__select",
                                            value: m,
                                            onChange: e => h(e.target.value),
                                            children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                                value: e,
                                                children: e
                                            }, e))
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "cl-rsvp__field",
                                        children: [(0, r.jsx)("label", {
                                            className: "cl-rsvp__label cl-font-label",
                                            children: "Children"
                                        }), (0, r.jsx)("select", {
                                            className: "cl-rsvp__select",
                                            value: g,
                                            onChange: e => _(e.target.value),
                                            children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                                value: e,
                                                children: e
                                            }, e))
                                        })]
                                    })]
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "cl-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "cl-rsvp__label cl-font-label",
                                    children: "Message for the Couple"
                                }), (0, r.jsx)("textarea", {
                                    className: "cl-rsvp__textarea",
                                    placeholder: "Write your wishes...",
                                    value: f,
                                    onChange: e => x(e.target.value),
                                    rows: 3
                                })]
                            }), A && (0, r.jsx)("p", {
                                style: {
                                    color: "#c53030",
                                    fontSize: "0.9rem",
                                    textAlign: "center"
                                },
                                children: A
                            }), (0, r.jsx)("button", {
                                type: "submit",
                                className: "cl-rsvp__submit cl-font-label",
                                disabled: null === o || !p.trim() || k,
                                children: k ? "Sending..." : "Send RSVP"
                            })]
                        })]
                    })]
                })
            }

            function C() {
                let {
                    coupleDetails: e,
                    weddingDetails: n
                } = (0, s.d)(), t = (0, a.useRef)(null), i = (null == e ? void 0 : e.groomFirstName) || "Groom", l = (null == e ? void 0 : e.brideFirstName) || "Bride", p = (0, h.Sb)(null == n ? void 0 : n.weddingDate, "short"), u = "#".concat(i).concat(l, "Wedding");
                return (0, c.L)(() => {
                    let e = {
                        trigger: t.current,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    };
                    d.Ay.from(".cl-footer__content > *", {
                        scrollTrigger: e,
                        opacity: 0,
                        y: 20,
                        duration: .6,
                        stagger: .08,
                        ease: "power2.out"
                    }), d.Ay.to(".cl-footer__gopuram", {
                        scrollTrigger: {
                            trigger: t.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: !0
                        },
                        y: "-8%",
                        ease: "none"
                    })
                }, {
                    scope: t
                }), (0, r.jsxs)("section", {
                    className: "cl-footer cl-section",
                    ref: t,
                    children: [(0, r.jsx)(o.default, {
                        src: "/assets/classic/florals/marigold-toran.png",
                        alt: "",
                        width: 1200,
                        height: 64,
                        className: "cl-footer__toran",
                        "aria-hidden": "true"
                    }), (0, r.jsx)(o.default, {
                        src: "/assets/classic/cultural/kovil-gopuram.png",
                        alt: "",
                        width: 400,
                        height: 400,
                        className: "cl-footer__gopuram",
                        "aria-hidden": "true"
                    }), (0, r.jsxs)("div", {
                        className: "cl-footer__content",
                        children: [(0, r.jsxs)("h2", {
                            className: "cl-footer__names cl-font-heading",
                            children: [i, " & ", l]
                        }), p && (0, r.jsx)("p", {
                            className: "cl-footer__date cl-font-label",
                            children: p
                        }), (0, r.jsx)("p", {
                            className: "cl-footer__hashtag cl-font-body",
                            children: u
                        }), (0, r.jsx)("p", {
                            className: "cl-footer__blessing cl-font-formal",
                            children: "Shubham Bhavatu"
                        }), (0, r.jsx)("div", {
                            className: "cl-gold-line"
                        }), (0, r.jsxs)("p", {
                            className: "cl-footer__brand cl-font-label",
                            children: ["Made with love —", " ", (0, r.jsx)("a", {
                                href: "https://myshaadhilink.in",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "MyShaadhiLink"
                            })]
                        })]
                    })]
                })
            }
            d.Ay.registerPlugin(u.u), t(2396), d.Ay.registerPlugin(u.u);
            var A = t(79606),
                S = t(92691),
                T = t(6386),
                L = t.n(T),
                z = t(37442),
                M = t.n(z),
                D = t(65804),
                E = t.n(D);

            function P(e) {
                var n, t, o, c, h, _, v, y, x, w;
                let {
                    invitation: N,
                    guestName: T,
                    embed: z = !1,
                    demo: D = !1
                } = e, {
                    backgroundMusic: P,
                    coupleDetails: W
                } = N, R = z ? null : null != (w = null == P || null == (t = P.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? w : null, [F, I] = (0, a.useState)(!1), G = (null == W ? void 0 : W.groomFirstName) || "Groom", B = (null == W ? void 0 : W.brideFirstName) || "Bride", V = (0, a.useRef)(null), q = [L().variable, M().variable, E().variable].join(" ");
                return (0, a.useEffect)(() => {
                    let e = new S.default({
                        duration: 1.4,
                        easing: e => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
                        touchMultiplier: 1.5
                    });
                    e.on("scroll", u.u.update), d.Ay.ticker.add(n => {
                        e.raf(1e3 * n)
                    }), d.Ay.ticker.lagSmoothing(0);
                    let n = () => {
                        requestAnimationFrame(() => {
                            u.u.refresh()
                        })
                    };
                    return n(), window.addEventListener("load", n), () => {
                        window.removeEventListener("load", n), e.destroy()
                    }
                }, []), (0, r.jsx)(s.A, {
                    invitation: N,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: R,
                        children: (0, r.jsxs)("div", {
                            ref: V,
                            className: "classic ".concat(q).concat(z ? " classic--embed" : ""),
                            children: [z && (0, r.jsx)("style", {
                                children: "\n              html, body { scrollbar-width: none; -ms-overflow-style: none; overflow-x: hidden; }\n              html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n            "
                            }), !F && (0, r.jsx)(l, {
                                groomName: G,
                                brideName: B,
                                onOpen: () => I(!0)
                            }), (null == (o = N.sectionVisibility) ? void 0 : o.showHero) !== !1 && (0, r.jsx)(p, {
                                guestName: T
                            }), (null == (c = N.sectionVisibility) ? void 0 : c.showCouple) !== !1 && (0, r.jsx)(m, {}), (null == (h = N.sectionVisibility) ? void 0 : h.showEvents) !== !1 && (0, r.jsx)(g, {}), (null == (_ = N.sectionVisibility) ? void 0 : _.showCountdown) !== !1 && (0, r.jsx)(f, {}), (null == (v = N.sectionVisibility) ? void 0 : v.showGallery) !== !1 && (0, r.jsx)(b, {}), (null == (y = N.sectionVisibility) ? void 0 : y.showVenue) !== !1 && (0, r.jsx)(j, {}), (null == (x = N.sectionVisibility) ? void 0 : x.showRsvp) !== !1 && (0, r.jsx)(k, {}), (0, r.jsx)(C, {}), !z && D && (0, r.jsx)(A.A, {
                                visible: F,
                                templateName: "Classic",
                                price: "2,999"
                            })]
                        })
                    })
                })
            }
            d.Ay.registerPlugin(u.u)
        },
        6240: () => {},
        10599: () => {},
        12452: () => {},
        12460: (e, n, t) => {
            "use strict";
            t.d(n, {
                s: () => a
            });
            let r = "/api/analytics/ingest";

            function a(e) {
                let {
                    event_type: n,
                    payload: t
                } = e, a = sessionStorage.getItem("_iv_sid");
                if (!a) return;
                let s = JSON.stringify({
                    events: [{
                        event_type: n,
                        session_id: a,
                        page_path: window.location.pathname,
                        payload: null != t ? t : {},
                        referrer: document.referrer || void 0,
                        ...{
                            utm_source: sessionStorage.getItem("_iv_utm_source") || void 0,
                            utm_medium: sessionStorage.getItem("_iv_utm_medium") || void 0,
                            utm_campaign: sessionStorage.getItem("_iv_utm_campaign") || void 0
                        }
                    }]
                });
                try {
                    if (navigator.sendBeacon) {
                        let e = new Blob([s], {
                            type: "application/json"
                        });
                        if (navigator.sendBeacon(r, e)) return
                    }
                } catch (e) {}
                fetch(r, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: s,
                    keepalive: !0
                }).catch(() => {})
            }
        },
        15051: () => {},
        15346: () => {},
        15819: () => {},
        19108: () => {},
        19804: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => R
            });
            var r = t(95155);
            t(50470), t(102);
            var a = t(12115),
                s = t(19882),
                i = t(62994);
            t(15819);
            var o = t(47605),
                l = t(55580);
            o.Ay.registerPlugin(l.u);
            let c = [{
                left: "2%",
                top: "0%",
                size: 48,
                targetOpacity: .8
            }, {
                left: "78%",
                top: "2%",
                size: 55,
                targetOpacity: .85
            }, {
                left: "38%",
                top: "1%",
                size: 34,
                targetOpacity: .55
            }, {
                left: "-2%",
                top: "18%",
                size: 60,
                targetOpacity: .9
            }, {
                left: "76%",
                top: "14%",
                size: 52,
                targetOpacity: .75
            }, {
                left: "18%",
                top: "10%",
                size: 28,
                targetOpacity: .45
            }, {
                left: "58%",
                top: "8%",
                size: 26,
                targetOpacity: .4
            }, {
                left: "-3%",
                top: "40%",
                size: 44,
                targetOpacity: .6
            }, {
                left: "82%",
                top: "35%",
                size: 42,
                targetOpacity: .55
            }, {
                left: "12%",
                top: "32%",
                size: 30,
                targetOpacity: .4
            }, {
                left: "68%",
                top: "38%",
                size: 32,
                targetOpacity: .45
            }];

            function d(e) {
                let {
                    guestName: n
                } = e, {
                    coupleDetails: t,
                    weddingDetails: i
                } = (0, s.d)(), l = (null == t ? void 0 : t.groomFirstName) || "Groom", d = (null == t ? void 0 : t.brideFirstName) || "Bride", p = (null == i ? void 0 : i.weddingDateDisplay) || "", u = (0, a.useRef)(null), m = (0, a.useRef)(null), h = (0, a.useRef)(null), g = (0, a.useRef)([]), _ = (0, a.useRef)(null), v = (0, a.useRef)(null), y = (0, a.useRef)({
                    time: 0
                });
                return (0, a.useEffect)(() => {
                    if (!u.current || !h.current) return;
                    let e = o.Ay.context(() => {
                        o.Ay.fromTo(h.current.children, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: 1.2,
                            stagger: .2,
                            ease: "power2.out",
                            delay: .3
                        }), g.current.forEach((e, n) => {
                            if (!e) return;
                            let t = c[n],
                                r = 60 + 60 * Math.random(),
                                a = 1.8 + .8 * Math.random(),
                                s = .2 + +Math.random(),
                                i = 3 + 3 * Math.random(),
                                l = 2.5 + 3 * Math.random();
                            o.Ay.fromTo(e, {
                                opacity: 0,
                                y: r
                            }, {
                                opacity: t.targetOpacity,
                                y: 0,
                                duration: a,
                                delay: s,
                                ease: "power2.out"
                            }), o.Ay.to(e, {
                                y: -(8 + 15 * Math.random()),
                                duration: i,
                                repeat: -1,
                                yoyo: !0,
                                ease: "sine.inOut",
                                delay: s + a + .3
                            }), o.Ay.to(e, {
                                x: (Math.random() > .5 ? 1 : -1) * 4,
                                duration: l,
                                repeat: -1,
                                yoyo: !0,
                                ease: "sine.inOut",
                                delay: s + .5 * a
                            })
                        });
                        let e = () => {
                            m.current && m.current.readyState >= 2 && (m.current.currentTime = y.current.time)
                        };
                        o.Ay.ticker.add(e);
                        let n = o.Ay.timeline({
                            scrollTrigger: {
                                trigger: u.current,
                                start: "top top",
                                end: "+=200%",
                                scrub: .5,
                                pin: !0,
                                anticipatePin: 1
                            }
                        });
                        return _.current && n.to(_.current, {
                            opacity: 0,
                            duration: .05
                        }, .06), n.to(h.current, {
                            opacity: 0,
                            y: -30,
                            duration: .12,
                            ease: "power1.in"
                        }, .08), n.to(".siw-hero__lantern", {
                            y: "-=50",
                            opacity: 0,
                            stagger: .005,
                            duration: .12
                        }, .08), n.to(y.current, {
                            time: 2,
                            duration: .65,
                            ease: "none"
                        }, .05), v.current && n.to(v.current, {
                            opacity: 1,
                            duration: .2,
                            ease: "power2.in"
                        }, .65), () => {
                            o.Ay.ticker.remove(e)
                        }
                    }, u);
                    return () => e.revert()
                }, []), (0, r.jsxs)("section", {
                    ref: u,
                    className: "siw-hero siw-scene",
                    "aria-label": "Wedding hero",
                    children: [(0, r.jsx)("div", {
                        className: "siw-hero__video-wrap",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("video", {
                            ref: m,
                            className: "siw-hero__video",
                            src: "/assets/south-indian-wedding/hero-gopuram-descent.mp4",
                            muted: !0,
                            playsInline: !0,
                            preload: "auto"
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-hero__lanterns",
                        "aria-hidden": "true",
                        children: c.map((e, n) => (0, r.jsx)("div", {
                            ref: e => {
                                g.current[n] = e
                            },
                            className: "siw-hero__lantern",
                            style: {
                                left: e.left,
                                top: e.top,
                                width: e.size,
                                height: 1.25 * e.size
                            },
                            children: (0, r.jsx)("img", {
                                src: "/assets/south-indian-wedding/sky-lantern.png",
                                alt: ""
                            })
                        }, n))
                    }), (0, r.jsxs)("div", {
                        ref: h,
                        className: "siw-hero__content",
                        children: [(0, r.jsxs)("div", {
                            className: "siw-hero__names-group",
                            children: [(0, r.jsx)("h1", {
                                className: "siw-hero__name",
                                children: l
                            }), (0, r.jsxs)("div", {
                                className: "siw-hero__weds-row",
                                children: [(0, r.jsx)("span", {
                                    className: "siw-hero__weds-line siw-hero__weds-line--left",
                                    "aria-hidden": "true"
                                }), (0, r.jsx)("span", {
                                    className: "siw-hero__weds",
                                    children: "Weds"
                                }), (0, r.jsx)("span", {
                                    className: "siw-hero__weds-line siw-hero__weds-line--right",
                                    "aria-hidden": "true"
                                })]
                            }), (0, r.jsx)("h1", {
                                className: "siw-hero__name",
                                children: d
                            })]
                        }), (0, r.jsx)("div", {
                            className: "siw-hero__flourish",
                            "aria-hidden": "true"
                        }), p && (0, r.jsx)("p", {
                            className: "siw-hero__date",
                            children: p
                        })]
                    }), (0, r.jsx)("div", {
                        ref: _,
                        className: "siw-hero__scroll-hint",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("div", {
                            className: "siw-hero__scroll-hint-line"
                        })
                    }), (0, r.jsx)("div", {
                        ref: v,
                        className: "siw-hero__fade-out",
                        "aria-hidden": "true"
                    })]
                })
            }
            t(88055);
            var p = t(15239);

            function u() {
                var e, n, t, i;
                let {
                    coupleDetails: l,
                    weddingDetails: c
                } = (0, s.d)(), d = (0, a.useRef)(null), u = (0, a.useRef)(null), m = (0, a.useRef)(null), h = (0, a.useRef)(null), g = (0, a.useRef)(null), _ = (0, a.useRef)(null), v = (0, a.useRef)(null), y = (0, a.useRef)(null), f = (null == l ? void 0 : l.groomFullName) || "Groom", x = (null == l ? void 0 : l.brideFullName) || "Bride", b = null == l || null == (n = l.groomPhoto) || null == (e = n.node) ? void 0 : e.sourceUrl, j = null == l || null == (i = l.bridePhoto) || null == (t = i.node) ? void 0 : t.sourceUrl, w = !!(b || j), N = (null == l ? void 0 : l.groomParentLabel) || "Son of", k = (null == l ? void 0 : l.brideParentLabel) || "Daughter of", C = (null == l ? void 0 : l.groomParents) || "", A = (null == l ? void 0 : l.brideParents) || "", S = (null == c ? void 0 : c.blessingText) || "";
                return (0, a.useEffect)(() => {
                    if (!d.current) return;
                    let e = o.Ay.context(() => {
                        d.current, u.current && o.Ay.fromTo(u.current, {
                            opacity: 0,
                            y: -30,
                            scale: .85
                        }, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 1,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: u.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), m.current && o.Ay.fromTo(m.current, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: .85,
                            y: 0,
                            duration: .8,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: m.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), h.current && o.Ay.fromTo(h.current, {
                            scaleX: 0,
                            opacity: 0
                        }, {
                            scaleX: 1,
                            opacity: .4,
                            duration: .8,
                            ease: "power2.inOut",
                            scrollTrigger: {
                                trigger: h.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), g.current && o.Ay.fromTo(g.current, {
                            x: -60,
                            opacity: 0
                        }, {
                            x: 0,
                            opacity: 1,
                            duration: .9,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: g.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), v.current && o.Ay.fromTo(v.current, {
                            opacity: 0,
                            scale: .5
                        }, {
                            opacity: .35,
                            scale: 1,
                            duration: .6,
                            ease: "back.out(1.5)",
                            delay: .2,
                            scrollTrigger: {
                                trigger: v.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), _.current && o.Ay.fromTo(_.current, {
                            x: 60,
                            opacity: 0
                        }, {
                            x: 0,
                            opacity: 1,
                            duration: .9,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: _.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), y.current && y.current.children.length > 0 && o.Ay.fromTo(y.current.children, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            stagger: .15,
                            duration: .7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: y.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        })
                    }, d);
                    return () => e.revert()
                }, []), (0, r.jsxs)("section", {
                    ref: d,
                    className: "siw-couple",
                    "aria-label": "Couple introduction",
                    children: [(0, r.jsx)("div", {
                        className: "siw-couple__glow",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-couple__toran",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/toran-mango-marigold.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        className: "siw-couple__content",
                        children: [(0, r.jsxs)("div", {
                            className: "siw-couple__blessing-area",
                            children: [(0, r.jsx)("img", {
                                ref: u,
                                src: "/assets/south-indian-wedding/ganesha-ornament.png",
                                alt: "Lord Ganesha",
                                className: "siw-couple__ganesha"
                            }), S && (0, r.jsx)("p", {
                                ref: m,
                                className: "siw-couple__blessing siw-font-formal",
                                children: S
                            }), (0, r.jsx)("div", {
                                ref: h,
                                className: "siw-couple__gold-line",
                                "aria-hidden": "true"
                            })]
                        }), w ? (0, r.jsxs)("div", {
                            className: "siw-couple__photos",
                            children: [(0, r.jsxs)("div", {
                                ref: g,
                                className: "siw-couple__photo-card",
                                children: [(0, r.jsxs)("div", {
                                    className: "siw-couple__photo-wrap",
                                    children: [b ? (0, r.jsx)(p.default, {
                                        src: b,
                                        alt: f,
                                        fill: !0,
                                        sizes: "160px",
                                        className: "siw-couple__photo"
                                    }) : (0, r.jsx)("div", {
                                        className: "siw-couple__photo siw-couple__photo--placeholder"
                                    }), (0, r.jsx)("div", {
                                        className: "siw-couple__photo-border",
                                        "aria-hidden": "true"
                                    })]
                                }), (0, r.jsx)("h2", {
                                    className: "siw-couple__name siw-font-heading",
                                    children: f
                                })]
                            }), (0, r.jsx)("span", {
                                ref: v,
                                className: "siw-couple__ampersand siw-font-display",
                                children: "&"
                            }), (0, r.jsxs)("div", {
                                ref: _,
                                className: "siw-couple__photo-card",
                                children: [(0, r.jsxs)("div", {
                                    className: "siw-couple__photo-wrap",
                                    children: [j ? (0, r.jsx)(p.default, {
                                        src: j,
                                        alt: x,
                                        fill: !0,
                                        sizes: "160px",
                                        className: "siw-couple__photo"
                                    }) : (0, r.jsx)("div", {
                                        className: "siw-couple__photo siw-couple__photo--placeholder"
                                    }), (0, r.jsx)("div", {
                                        className: "siw-couple__photo-border",
                                        "aria-hidden": "true"
                                    })]
                                }), (0, r.jsx)("h2", {
                                    className: "siw-couple__name siw-font-heading",
                                    children: x
                                })]
                            })]
                        }) : (0, r.jsxs)("div", {
                            className: "siw-couple__names-only",
                            children: [(0, r.jsx)("div", {
                                ref: g,
                                className: "siw-couple__name-card",
                                children: (0, r.jsx)("h2", {
                                    className: "siw-couple__name siw-couple__name--large siw-font-heading",
                                    children: f
                                })
                            }), (0, r.jsx)("span", {
                                ref: v,
                                className: "siw-couple__ampersand siw-couple__ampersand--large siw-font-display",
                                children: "&"
                            }), (0, r.jsx)("div", {
                                ref: _,
                                className: "siw-couple__name-card",
                                children: (0, r.jsx)("h2", {
                                    className: "siw-couple__name siw-couple__name--large siw-font-heading",
                                    children: x
                                })
                            })]
                        }), (0, r.jsxs)("div", {
                            ref: y,
                            className: "siw-couple__parents",
                            children: [C && (0, r.jsxs)("div", {
                                className: "siw-couple__parent-info",
                                children: [(0, r.jsx)("span", {
                                    className: "siw-couple__parent-label siw-font-label",
                                    children: N
                                }), (0, r.jsx)("p", {
                                    className: "siw-couple__parent-names siw-font-formal",
                                    children: C
                                })]
                            }), A && (0, r.jsxs)("div", {
                                className: "siw-couple__parent-info",
                                children: [(0, r.jsx)("span", {
                                    className: "siw-couple__parent-label siw-font-label",
                                    children: k
                                }), (0, r.jsx)("p", {
                                    className: "siw-couple__parent-names siw-font-formal",
                                    children: A
                                })]
                            })]
                        })]
                    })]
                })
            }
            o.Ay.registerPlugin(l.u), t(98116);
            var m = t(43711);

            function h() {
                let e = (0, s.d)(),
                    n = (0, m.xm)(e.events),
                    t = (0, a.useRef)(null),
                    i = (0, a.useRef)(null),
                    l = (0, a.useRef)(null),
                    c = (0, a.useRef)(null),
                    d = (0, a.useRef)(null),
                    p = (0, a.useRef)(null);
                return ((0, a.useEffect)(() => {
                    if (!t.current || 0 === n.length) return;
                    let e = o.Ay.context(() => {
                        i.current && o.Ay.fromTo(i.current, {
                            opacity: 0,
                            y: -20,
                            scale: .85
                        }, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: .8,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: i.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), l.current && o.Ay.fromTo(l.current, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            duration: .8,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: l.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), c.current && o.Ay.fromTo(c.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: .5,
                            y: 0,
                            duration: .7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: c.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), d.current && o.Ay.fromTo(d.current, {
                            scaleX: 0,
                            opacity: 0
                        }, {
                            scaleX: 1,
                            opacity: .4,
                            duration: .8,
                            ease: "power2.inOut",
                            scrollTrigger: {
                                trigger: d.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), p.current && p.current.children.length > 0 && o.Ay.fromTo(p.current.children, {
                            opacity: 0,
                            y: 40
                        }, {
                            opacity: 1,
                            y: 0,
                            stagger: .12,
                            duration: .7,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: p.current,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        })
                    }, t);
                    return () => e.revert()
                }, [n.length]), 0 === n.length) ? null : (0, r.jsxs)("section", {
                    ref: t,
                    className: "siw-events",
                    "aria-label": "Wedding events",
                    children: [(0, r.jsx)("div", {
                        className: "siw-events__glow",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-events__toran",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/toran-mango-marigold.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        className: "siw-events__content",
                        children: [(0, r.jsxs)("div", {
                            className: "siw-events__header",
                            children: [(0, r.jsx)("img", {
                                ref: i,
                                src: "/assets/south-indian-wedding/kuthu-vilakku-icon.png",
                                alt: "",
                                className: "siw-events__lamp-icon",
                                "aria-hidden": "true"
                            }), (0, r.jsx)("h2", {
                                ref: l,
                                className: "siw-events__heading siw-font-heading",
                                children: "Celebrations"
                            }), (0, r.jsx)("p", {
                                ref: c,
                                className: "siw-events__subtext siw-font-label",
                                children: "Join us for the following ceremonies"
                            }), (0, r.jsx)("div", {
                                ref: d,
                                className: "siw-events__gold-line",
                                "aria-hidden": "true"
                            })]
                        }), (0, r.jsx)("div", {
                            ref: p,
                            className: "siw-events__list",
                            children: n.map((e, n) => (0, r.jsxs)("div", {
                                className: "siw-events__card",
                                children: [(0, r.jsx)("h3", {
                                    className: "siw-events__card-name siw-font-label",
                                    children: e.name
                                }), (e.date || e.time) && (0, r.jsxs)("p", {
                                    className: "siw-events__card-datetime siw-font-formal",
                                    children: [e.date, e.date && e.time && " \xb7 ", e.time]
                                }), e.venue && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("div", {
                                        className: "siw-events__card-dot",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("p", {
                                        className: "siw-events__card-venue siw-font-formal",
                                        children: e.venue
                                    })]
                                })]
                            }, n))
                        })]
                    })]
                })
            }

            function g() {
                let {
                    weddingDetails: e
                } = (0, s.d)(), n = (null == e ? void 0 : e.weddingDateDisplay) || "", t = (0, m.Rz)(null == e ? void 0 : e.weddingDate, null == e ? void 0 : e.weddingTime), i = (0, a.useCallback)(() => (function(e) {
                    let n = new Date().getTime(),
                        t = Math.max(0, new Date(e).getTime() - n);
                    return {
                        days: Math.floor(t / 864e5),
                        hours: Math.floor(t % 864e5 / 36e5),
                        minutes: Math.floor(t % 36e5 / 6e4),
                        seconds: Math.floor(t % 6e4 / 1e3)
                    }
                })(t), [t]), [l, c] = (0, a.useState)(i), d = (0, a.useRef)(null), u = (0, a.useRef)(null), h = (0, a.useRef)(null), g = (0, a.useRef)(null), _ = (0, a.useRef)(null), v = (0, a.useRef)(null), y = (0, a.useRef)(null), f = (0, a.useRef)(null);
                (0, a.useEffect)(() => {
                    let e = setInterval(() => {
                        c(i())
                    }, 1e3);
                    return () => clearInterval(e)
                }, [i]), (0, a.useEffect)(() => {
                    if (!d.current) return;
                    let e = o.Ay.context(() => {
                        let e = d.current,
                            n = o.Ay.timeline({
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top top",
                                    end: "+=150%",
                                    pin: !0,
                                    scrub: 1.2,
                                    anticipatePin: 1
                                }
                            });
                        u.current && o.Ay.to(u.current, {
                            y: "-18%",
                            ease: "none",
                            scrollTrigger: {
                                trigger: e,
                                start: "top top",
                                end: "+=150%",
                                scrub: !0
                            }
                        }), g.current && n.fromTo(g.current, {
                            opacity: 0,
                            scale: .6,
                            y: 20
                        }, {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            ease: "back.out(1.5)",
                            duration: .12
                        }, .05), _.current && n.fromTo(_.current, {
                            opacity: 0,
                            y: 25
                        }, {
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .1), v.current && n.fromTo(v.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: .5,
                            y: 0,
                            ease: "power2.out",
                            duration: .08
                        }, .15), y.current && y.current.children.length > 0 && n.fromTo(y.current.children, {
                            opacity: 0,
                            scale: .7,
                            y: 30
                        }, {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            stagger: .04,
                            ease: "back.out(1.5)",
                            duration: .2
                        }, .25), f.current && n.fromTo(f.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .55), h.current && n.to(h.current, {
                            y: -25,
                            opacity: .85,
                            ease: "power1.in",
                            duration: .15
                        }, .85)
                    }, d);
                    return () => e.revert()
                }, []);
                let x = [{
                    value: l.days,
                    label: "Days"
                }, {
                    value: l.hours,
                    label: "Hours"
                }, {
                    value: l.minutes,
                    label: "Min"
                }, {
                    value: l.seconds,
                    label: "Sec"
                }];
                return (0, r.jsxs)("section", {
                    ref: d,
                    className: "siw-countdown siw-scene",
                    "aria-label": "Wedding countdown",
                    children: [(0, r.jsx)("div", {
                        ref: u,
                        className: "siw-countdown__bg",
                        children: (0, r.jsx)(p.default, {
                            src: "/assets/south-indian-wedding/kuthu-vilakku-kolam-night.jpeg",
                            alt: "",
                            fill: !0,
                            sizes: "100vw",
                            className: "siw-scene__bg-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-countdown__overlay"
                    }), (0, r.jsx)("div", {
                        className: "siw-glow siw-countdown__glow",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-top",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--tl",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--br",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        ref: h,
                        className: "siw-countdown__content",
                        children: [(0, r.jsx)("img", {
                            ref: g,
                            src: "/assets/south-indian-wedding/kuthu-vilakku-icon.png",
                            alt: "",
                            className: "siw-countdown__lamp",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("h2", {
                            ref: _,
                            className: "siw-countdown__heading siw-font-heading",
                            children: "Shubh Muhurtham"
                        }), (0, r.jsx)("p", {
                            ref: v,
                            className: "siw-countdown__subtext siw-font-label",
                            children: "The auspicious moment awaits"
                        }), (0, r.jsx)("div", {
                            ref: y,
                            className: "siw-countdown__timer",
                            role: "timer",
                            "aria-label": "Countdown timer",
                            children: x.map(e => (0, r.jsxs)("div", {
                                className: "siw-countdown__unit",
                                children: [(0, r.jsx)("span", {
                                    className: "siw-countdown__number siw-font-heading",
                                    suppressHydrationWarning: !0,
                                    children: String(e.value).padStart(2, "0")
                                }), (0, r.jsx)("span", {
                                    className: "siw-countdown__label siw-font-label",
                                    children: e.label
                                })]
                            }, e.label))
                        }), n && (0, r.jsx)("p", {
                            ref: f,
                            className: "siw-countdown__date siw-font-formal",
                            children: n
                        })]
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-bottom",
                        "aria-hidden": "true"
                    })]
                })
            }
            o.Ay.registerPlugin(l.u), t(55800), o.Ay.registerPlugin(l.u), t(29059);
            var _ = t(79316);

            function v() {
                let e = (0, s.d)(),
                    n = (0, m.GP)(e.gallery),
                    t = (0, a.useRef)(null),
                    i = (0, a.useRef)(null),
                    l = (0, a.useRef)(null),
                    c = (0, a.useRef)(null),
                    d = (0, a.useRef)(null),
                    [u, h] = (0, a.useState)(-1);
                (0, a.useEffect)(() => {
                    if (!t.current || 0 === n.length) return;
                    let e = o.Ay.context(() => {
                        let e = t.current,
                            n = o.Ay.timeline({
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top top",
                                    end: "+=180%",
                                    pin: !0,
                                    scrub: 1.2,
                                    anticipatePin: 1
                                }
                            });
                        if (i.current && o.Ay.to(i.current, {
                                y: "-15%",
                                ease: "none",
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top top",
                                    end: "+=180%",
                                    scrub: !0
                                }
                            }), c.current && c.current.children.length > 0 && n.fromTo(c.current.children, {
                                opacity: 0,
                                y: 25
                            }, {
                                opacity: 1,
                                y: 0,
                                stagger: .02,
                                ease: "power2.out",
                                duration: .1
                            }, .03), d.current && d.current.children.length > 0) {
                            let e = d.current.children,
                                t = e.length,
                                r = .55 / t;
                            for (let a = 0; a < t; a++) {
                                let t = e[a],
                                    s = .15 + a * r,
                                    i = a % 2 == 0 ? -40 : 40;
                                n.fromTo(t, {
                                    opacity: 0,
                                    scale: .85,
                                    x: i,
                                    y: 30
                                }, {
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                    y: 0,
                                    ease: "power3.out",
                                    duration: 1.5 * r
                                }, s)
                            }
                        }
                        l.current && n.to(l.current, {
                            y: -25,
                            opacity: .85,
                            ease: "power1.in",
                            duration: .12
                        }, .88)
                    }, t);
                    return () => e.revert()
                }, [n.length]);
                let g = (0, a.useCallback)(e => {
                    h(e)
                }, []);
                return 0 === n.length ? null : (0, r.jsxs)("section", {
                    ref: t,
                    className: "siw-gallery siw-scene",
                    "aria-label": "Photo gallery",
                    children: [(0, r.jsx)("div", {
                        ref: i,
                        className: "siw-gallery__bg",
                        children: (0, r.jsx)(p.default, {
                            src: "/assets/south-indian-wedding/temple-entrance-marigold-night.jpeg",
                            alt: "",
                            fill: !0,
                            sizes: "100vw",
                            className: "siw-scene__bg-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-gallery__overlay"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-top",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-gallery__leaf siw-gallery__leaf--left",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/banana-leaf-pair.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-gallery__leaf siw-gallery__leaf--right",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/banana-leaf-pair.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        ref: l,
                        className: "siw-gallery__content",
                        children: [(0, r.jsxs)("div", {
                            ref: c,
                            className: "siw-gallery__header",
                            children: [(0, r.jsx)("img", {
                                src: "/assets/south-indian-wedding/peacock.png",
                                alt: "",
                                className: "siw-gallery__peacock",
                                "aria-hidden": "true"
                            }), (0, r.jsx)("h2", {
                                className: "siw-gallery__heading siw-font-heading",
                                children: "Gallery"
                            }), (0, r.jsx)("p", {
                                className: "siw-gallery__subtext siw-font-label",
                                children: "Our moments together"
                            })]
                        }), (0, r.jsx)("div", {
                            ref: d,
                            className: "siw-gallery__grid",
                            children: n.map((e, n) => (0, r.jsx)("div", {
                                className: "siw-gallery__item".concat(0 === n ? " siw-gallery__item--wide" : ""),
                                onClick: () => g(n),
                                role: "button",
                                tabIndex: 0,
                                "aria-label": "View photo ".concat(n + 1),
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && g(n)
                                },
                                children: (0, r.jsx)(p.default, {
                                    src: e,
                                    alt: "Gallery photo ".concat(n + 1),
                                    fill: !0,
                                    sizes: "(min-width: 768px) 33vw, 50vw"
                                })
                            }, n))
                        })]
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-bottom",
                        "aria-hidden": "true"
                    }), (0, r.jsx)(_.Ay, {
                        open: u >= 0,
                        close: () => h(-1),
                        index: u,
                        slides: n.map(e => ({
                            src: e
                        }))
                    })]
                })
            }

            function y() {
                let {
                    venue: e
                } = (0, s.d)(), n = (0, a.useRef)(null), t = (0, a.useRef)(null), i = (0, a.useRef)(null), l = (0, a.useRef)(null), c = (0, a.useRef)(null), d = (0, a.useRef)(null), u = (0, a.useRef)(null), m = (0, a.useRef)(null), h = (0, a.useRef)(null), g = (0, a.useRef)(null), _ = (null == e ? void 0 : e.venueName) || "", v = (null == e ? void 0 : e.venueAddress) || "", y = (null == e ? void 0 : e.venueMapEmbed) || "", f = (null == e ? void 0 : e.venueDirectionsUrl) || "", x = null;
                if (y) {
                    let e = function(e) {
                        let n = e.trim();
                        if (n.includes("/maps/embed") || n.startsWith("<")) return n;
                        let t = n.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
                        if (t) return "https://www.google.com/maps?q=".concat(t[1], ",").concat(t[2], "&output=embed");
                        let r = n.match(/\/place\/([^/@]+)/);
                        return r ? "https://www.google.com/maps?q=".concat(encodeURIComponent(r[1]), "&output=embed") : "https://www.google.com/maps?q=".concat(encodeURIComponent(n), "&output=embed")
                    }(y);
                    if (e.includes("maps.app.goo.gl") || e.includes("goo.gl")) {
                        let e = _ ? _ + (v ? ", " + v : "") : v || "";
                        e && (x = "https://www.google.com/maps?q=".concat(encodeURIComponent(e), "&output=embed"))
                    } else x = e
                } else _ && (x = "https://www.google.com/maps?q=".concat(encodeURIComponent(_ + (v ? ", " + v : "")), "&output=embed"));
                return (0, a.useEffect)(() => {
                    if (!n.current) return;
                    let e = o.Ay.context(() => {
                        let e = n.current,
                            r = o.Ay.timeline({
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top top",
                                    end: "+=150%",
                                    pin: !0,
                                    scrub: 1.2,
                                    anticipatePin: 1
                                }
                            });
                        t.current && o.Ay.to(t.current, {
                            y: "-15%",
                            ease: "none",
                            scrollTrigger: {
                                trigger: e,
                                start: "top top",
                                end: "+=150%",
                                scrub: !0
                            }
                        }), l.current && r.fromTo(l.current, {
                            opacity: 0,
                            scale: .7,
                            y: 20
                        }, {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            ease: "back.out(1.5)",
                            duration: .1
                        }, .05), c.current && r.fromTo(c.current, {
                            opacity: 0,
                            y: 25
                        }, {
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .08), d.current && r.fromTo(d.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: .5,
                            y: 0,
                            ease: "power2.out",
                            duration: .08
                        }, .12), u.current && r.fromTo(u.current, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .2), m.current && r.fromTo(m.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: .6,
                            y: 0,
                            ease: "power2.out",
                            duration: .08
                        }, .28), h.current && r.fromTo(h.current, {
                            opacity: 0,
                            scale: .85,
                            y: 30
                        }, {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            ease: "power3.out",
                            duration: .2
                        }, .38), g.current && r.fromTo(g.current, {
                            opacity: 0,
                            y: 15
                        }, {
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .62), i.current && r.to(i.current, {
                            y: -25,
                            opacity: .85,
                            ease: "power1.in",
                            duration: .15
                        }, .85)
                    }, n);
                    return () => e.revert()
                }, []), (0, r.jsxs)("section", {
                    ref: n,
                    className: "siw-venue siw-scene",
                    "aria-label": "Venue",
                    children: [(0, r.jsx)("div", {
                        ref: t,
                        className: "siw-venue__bg",
                        children: (0, r.jsx)(p.default, {
                            src: "/assets/south-indian-wedding/temple-courtyard-banana-night.jpeg",
                            alt: "",
                            fill: !0,
                            sizes: "100vw",
                            className: "siw-scene__bg-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-venue__overlay"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-top",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--tl",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--br",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        ref: i,
                        className: "siw-venue__content",
                        children: [(0, r.jsx)("img", {
                            ref: l,
                            src: "/assets/south-indian-wedding/location-ring.png",
                            alt: "",
                            className: "siw-venue__ring",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("h2", {
                            ref: c,
                            className: "siw-venue__heading siw-font-heading",
                            children: "Venue"
                        }), (0, r.jsx)("p", {
                            ref: d,
                            className: "siw-venue__subheading siw-font-label",
                            children: "Find your way to us"
                        }), _ && (0, r.jsx)("p", {
                            ref: u,
                            className: "siw-venue__name siw-font-heading",
                            children: _
                        }), v && (0, r.jsx)("p", {
                            ref: m,
                            className: "siw-venue__address siw-font-formal",
                            children: v
                        }), x && (x.startsWith("<") ? (() => {
                            let e = x.match(/src=["']([^"']+)["']/),
                                n = e ? e[1] : null;
                            return n ? (0, r.jsx)("div", {
                                ref: h,
                                className: "siw-venue__map",
                                children: (0, r.jsx)("iframe", {
                                    src: n,
                                    width: "100%",
                                    height: "100%",
                                    style: {
                                        border: 0
                                    },
                                    allowFullScreen: !0,
                                    loading: "lazy",
                                    referrerPolicy: "no-referrer-when-downgrade",
                                    title: "Venue location"
                                })
                            }) : null
                        })() : (0, r.jsx)("div", {
                            ref: h,
                            className: "siw-venue__map",
                            children: (0, r.jsx)("iframe", {
                                src: x,
                                width: "100%",
                                height: "100%",
                                style: {
                                    border: 0
                                },
                                allowFullScreen: !0,
                                loading: "lazy",
                                referrerPolicy: "no-referrer-when-downgrade",
                                title: "Venue location"
                            })
                        })), f && (0, r.jsx)("a", {
                            ref: g,
                            href: f,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "siw-venue__cta siw-font-label",
                            children: "Get Directions"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-bottom",
                        "aria-hidden": "true"
                    })]
                })
            }
            t(89159), o.Ay.registerPlugin(l.u), t(62932), o.Ay.registerPlugin(l.u), t(2004);
            var f = t(61817),
                x = t(71708);

            function b() {
                let e = (0, s.d)(),
                    {
                        rsvpSettings: n
                    } = e,
                    t = (0, a.useRef)(null),
                    i = (0, a.useRef)(null),
                    l = (0, a.useRef)(null),
                    c = (0, a.useRef)(null),
                    d = (0, a.useRef)(null),
                    u = (0, a.useRef)(null),
                    [m, h] = (0, a.useState)(null),
                    [g, _] = (0, a.useState)(""),
                    [v, y] = (0, a.useState)("1"),
                    [b, j] = (0, a.useState)(""),
                    [w, N] = (0, a.useState)(!1),
                    [k, C] = (0, a.useState)(!1),
                    [A, S] = (0, a.useState)("");
                (0, a.useEffect)(() => {
                    if (!t.current) return;
                    let e = o.Ay.context(() => {
                        let e = t.current,
                            n = o.Ay.timeline({
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top top",
                                    end: "+=120%",
                                    pin: !0,
                                    scrub: 1.2,
                                    anticipatePin: 1
                                }
                            });
                        i.current && o.Ay.to(i.current, {
                            y: "-12%",
                            ease: "none",
                            scrollTrigger: {
                                trigger: e,
                                start: "top top",
                                end: "+=120%",
                                scrub: !0
                            }
                        }), c.current && n.fromTo(c.current, {
                            opacity: 0,
                            y: 30,
                            scale: .95
                        }, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            ease: "power2.out",
                            duration: .15
                        }, .05), d.current && n.fromTo(d.current, {
                            opacity: 0,
                            y: 20
                        }, {
                            opacity: .7,
                            y: 0,
                            ease: "power2.out",
                            duration: .1
                        }, .12), u.current && u.current.children.length > 0 && n.fromTo(u.current.children, {
                            opacity: 0,
                            y: 25
                        }, {
                            opacity: 1,
                            y: 0,
                            stagger: .05,
                            ease: "power2.out",
                            duration: .15
                        }, .25)
                    }, t);
                    return () => e.revert()
                }, []);
                let T = async t => {
                    if (t.preventDefault(), !(null == n ? void 0 : n.rsvpEmail)) return;
                    C(!0), S("");
                    let r = await (0, f.A)({
                        rsvpEmail: n.rsvpEmail,
                        rsvpSubject: n.rsvpSubject || "Wedding RSVP",
                        invitationSlug: e.slug,
                        formData: {
                            name: g,
                            attending: !0 === m,
                            guests: v,
                            message: b || void 0
                        }
                    });
                    if (C(!1), !r.success) return void S(r.error || "Something went wrong. Please try again.");
                    N(!0), (0, x.default)({
                        particleCount: 100,
                        spread: 70,
                        origin: {
                            y: .6
                        },
                        colors: ["#E8A84C", "#F3ECBA", "#D4A438", "#C5942A", "#FFD700"]
                    })
                };
                return (0, r.jsxs)("section", {
                    ref: t,
                    className: "siw-rsvp siw-scene",
                    "aria-label": "RSVP",
                    children: [(0, r.jsx)("div", {
                        ref: i,
                        className: "siw-rsvp__bg",
                        children: (0, r.jsx)(p.default, {
                            src: "/assets/south-indian-wedding/temple-sanctum-door-night.jpeg",
                            alt: "",
                            fill: !0,
                            sizes: "100vw",
                            className: "siw-scene__bg-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-rsvp__overlay"
                    }), (0, r.jsx)("div", {
                        className: "siw-glow siw-rsvp__glow",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__blend-top",
                        "aria-hidden": "true"
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--tl",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--tr",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--bl",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsx)("div", {
                        className: "siw-scene__corner siw-scene__corner--br",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/gold-filigree-corner.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        ref: l,
                        className: "siw-rsvp__content",
                        children: [(0, r.jsx)("h2", {
                            ref: c,
                            className: "siw-rsvp__heading siw-font-heading",
                            children: "RSVP"
                        }), (0, r.jsx)("p", {
                            ref: d,
                            className: "siw-rsvp__subtext siw-font-formal",
                            children: "We would be honoured by your presence. Kindly let us know if you can join us."
                        }), w ? (0, r.jsx)("div", {
                            className: "siw-rsvp__success",
                            children: (0, r.jsx)("p", {
                                className: "siw-rsvp__success-text siw-font-formal",
                                children: "Thank you for your response!"
                            })
                        }) : (0, r.jsxs)("form", {
                            ref: u,
                            className: "siw-rsvp__form",
                            onSubmit: T,
                            children: [(0, r.jsxs)("div", {
                                className: "siw-rsvp__attendance",
                                children: [(0, r.jsx)("button", {
                                    type: "button",
                                    className: "siw-rsvp__attendance-btn".concat(!0 === m ? " siw-rsvp__attendance-btn--active" : ""),
                                    onClick: () => h(!0),
                                    children: "Joyfully Accept"
                                }), (0, r.jsx)("button", {
                                    type: "button",
                                    className: "siw-rsvp__attendance-btn".concat(!1 === m ? " siw-rsvp__attendance-btn--active" : ""),
                                    onClick: () => h(!1),
                                    children: "Regretfully Decline"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "siw-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "siw-rsvp__label siw-font-label",
                                    children: "Your Name"
                                }), (0, r.jsx)("input", {
                                    type: "text",
                                    className: "siw-rsvp__input",
                                    placeholder: "Enter your full name",
                                    value: g,
                                    onChange: e => _(e.target.value),
                                    required: !0
                                })]
                            }), m && (0, r.jsxs)("div", {
                                className: "siw-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "siw-rsvp__label siw-font-label",
                                    children: "Number of Guests"
                                }), (0, r.jsx)("select", {
                                    className: "siw-rsvp__select",
                                    value: v,
                                    onChange: e => y(e.target.value),
                                    children: [1, 2, 3, 4, 5].map(e => (0, r.jsxs)("option", {
                                        value: e,
                                        children: [e, " ", 1 === e ? "Guest" : "Guests"]
                                    }, e))
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "siw-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "siw-rsvp__label siw-font-label",
                                    children: "Message for the Couple"
                                }), (0, r.jsx)("textarea", {
                                    className: "siw-rsvp__textarea",
                                    placeholder: "Write your wishes...",
                                    value: b,
                                    onChange: e => j(e.target.value),
                                    rows: 3
                                })]
                            }), A && (0, r.jsx)("p", {
                                style: {
                                    color: "#f5a0a0",
                                    fontSize: "0.9rem",
                                    textAlign: "center"
                                },
                                children: A
                            }), (0, r.jsx)("button", {
                                type: "submit",
                                className: "siw-rsvp__submit",
                                disabled: null === m || !g.trim() || k,
                                children: k ? "Sending..." : "Send RSVP"
                            })]
                        })]
                    })]
                })
            }

            function j() {
                let {
                    coupleDetails: e,
                    weddingDetails: n
                } = (0, s.d)(), t = (null == e ? void 0 : e.groomFirstName) || "Groom", i = (null == e ? void 0 : e.brideFirstName) || "Bride", l = (null == n ? void 0 : n.weddingDateDisplay) || "", c = (0, a.useRef)(null), d = (0, a.useRef)(null), u = (0, a.useRef)(null);
                return (0, a.useEffect)(() => {
                    if (!c.current || !d.current) return;
                    let e = o.Ay.context(() => {
                        let e = c.current;
                        o.Ay.fromTo(d.current.children, {
                            opacity: 0,
                            y: 25
                        }, {
                            opacity: 1,
                            y: 0,
                            stagger: .05,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 70%",
                                end: "top 30%",
                                scrub: 1
                            }
                        }), u.current && o.Ay.to(u.current, {
                            y: "-8%",
                            ease: "none",
                            scrollTrigger: {
                                trigger: e,
                                start: "top bottom",
                                end: "bottom bottom",
                                scrub: !0
                            }
                        })
                    }, c);
                    return () => e.revert()
                }, []), (0, r.jsxs)("footer", {
                    ref: c,
                    className: "siw-footer",
                    "aria-label": "Footer",
                    children: [(0, r.jsx)("div", {
                        className: "siw-footer__toran",
                        "aria-hidden": "true",
                        children: (0, r.jsx)("img", {
                            src: "/assets/south-indian-wedding/toran-mango-marigold.png",
                            alt: ""
                        })
                    }), (0, r.jsxs)("div", {
                        ref: d,
                        className: "siw-footer__content",
                        children: [(0, r.jsxs)("h2", {
                            className: "siw-footer__names siw-font-heading",
                            children: [t, " ", (0, r.jsx)("span", {
                                className: "siw-footer__amp siw-font-display",
                                children: "&"
                            }), " ", i]
                        }), l && (0, r.jsx)("p", {
                            className: "siw-footer__date siw-font-label",
                            children: l
                        }), (0, r.jsxs)("p", {
                            className: "siw-footer__hashtag siw-font-formal",
                            children: ["#", t.replace(/\s/g, ""), i.replace(/\s/g, ""), "Wedding"]
                        }), (0, r.jsx)("p", {
                            className: "siw-footer__blessing siw-font-formal",
                            children: "Shubham Bhavatu"
                        }), (0, r.jsx)("div", {
                            className: "siw-footer__divider",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("p", {
                            className: "siw-footer__branding",
                            children: "Made with love \xb7 MyShaadhiLink"
                        })]
                    }), (0, r.jsxs)("div", {
                        ref: u,
                        className: "siw-footer__gopuram",
                        children: [(0, r.jsx)("div", {
                            className: "siw-footer__gopuram-fade",
                            "aria-hidden": "true"
                        }), (0, r.jsx)(p.default, {
                            src: "/assets/south-indian-wedding/footer-gopuram-night.jpeg",
                            alt: "Temple gopuram at night",
                            fill: !0,
                            sizes: "100vw",
                            className: "siw-footer__gopuram-img"
                        })]
                    })]
                })
            }
            o.Ay.registerPlugin(l.u), t(61874), o.Ay.registerPlugin(l.u);
            var w = t(79606),
                N = t(92691),
                k = t(3664),
                C = t.n(k),
                A = t(98137),
                S = t.n(A),
                T = t(53058),
                L = t.n(T),
                z = t(10259),
                M = t.n(z),
                D = t(59683),
                E = t.n(D),
                P = t(99374),
                W = t.n(P);

            function R(e) {
                var n, t, c, p, m, _, f, x, k, A;
                let {
                    invitation: T,
                    guestName: z,
                    embed: D = !1,
                    demo: P = !1
                } = e, {
                    backgroundMusic: R
                } = T, F = D ? null : null != (A = null == R || null == (t = R.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? A : null, I = (0, a.useRef)(null), G = [C().variable, S().variable, L().variable, M().variable, E().variable, W().variable].join(" ");
                return (0, a.useEffect)(() => {
                    let e = new N.default({
                        duration: 1.4,
                        easing: e => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
                        touchMultiplier: 1.5
                    });
                    e.on("scroll", l.u.update), o.Ay.ticker.add(n => {
                        e.raf(1e3 * n)
                    }), o.Ay.ticker.lagSmoothing(0);
                    let n = () => {
                        requestAnimationFrame(() => {
                            l.u.refresh()
                        })
                    };
                    return n(), window.addEventListener("load", n), () => {
                        window.removeEventListener("load", n), e.destroy()
                    }
                }, []), (0, r.jsx)(s.A, {
                    invitation: T,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: F,
                        children: (0, r.jsxs)("div", {
                            ref: I,
                            className: "south-indian-wedding ".concat(G).concat(D ? " south-indian-wedding--embed" : ""),
                            children: [(0, r.jsx)("style", {
                                children: "\n            html, body { scrollbar-width: none; -ms-overflow-style: none; }\n            html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n          "
                            }), (null == (c = T.sectionVisibility) ? void 0 : c.showHero) !== !1 && (0, r.jsx)(d, {
                                guestName: z
                            }), (null == (p = T.sectionVisibility) ? void 0 : p.showCouple) !== !1 && (0, r.jsx)(u, {}), (null == (m = T.sectionVisibility) ? void 0 : m.showEvents) !== !1 && (0, r.jsx)(h, {}), (null == (_ = T.sectionVisibility) ? void 0 : _.showCountdown) !== !1 && (0, r.jsx)(g, {}), (null == (f = T.sectionVisibility) ? void 0 : f.showGallery) !== !1 && (0, r.jsx)(v, {}), (null == (x = T.sectionVisibility) ? void 0 : x.showVenue) !== !1 && (0, r.jsx)(y, {}), (null == (k = T.sectionVisibility) ? void 0 : k.showRsvp) !== !1 && (0, r.jsx)(b, {}), (0, r.jsx)(j, {}), !D && P && (0, r.jsx)(w.A, {
                                visible: !0,
                                templateName: "South Indian Wedding",
                                price: "3,999"
                            })]
                        })
                    })
                })
            }
            o.Ay.registerPlugin(l.u)
        },
        19866: () => {},
        19882: (e, n, t) => {
            "use strict";
            t.d(n, {
                A: () => o,
                d: () => i
            });
            var r = t(95155),
                a = t(12115);
            let s = (0, a.createContext)(null);

            function i() {
                let e = (0, a.useContext)(s);
                if (!e) throw Error("useInvitation must be used within an InvitationProvider");
                return e
            }

            function o(e) {
                let {
                    invitation: n,
                    children: t
                } = e, a = n.brideFirst && n.coupleDetails ? { ...n,
                    coupleDetails: { ...n.coupleDetails,
                        groomFirstName: n.coupleDetails.brideFirstName,
                        groomFullName: n.coupleDetails.brideFullName,
                        groomPhoto: n.coupleDetails.bridePhoto,
                        groomParentLabel: n.coupleDetails.brideParentLabel,
                        groomParents: n.coupleDetails.brideParents,
                        brideFirstName: n.coupleDetails.groomFirstName,
                        brideFullName: n.coupleDetails.groomFullName,
                        bridePhoto: n.coupleDetails.groomPhoto,
                        brideParentLabel: n.coupleDetails.groomParentLabel,
                        brideParents: n.coupleDetails.groomParents
                    }
                } : n;
                return (0, r.jsx)(s.Provider, {
                    value: a,
                    children: t
                })
            }
        },
        24092: () => {},
        24685: () => {},
        25766: () => {},
        29059: () => {},
        31269: () => {},
        33631: () => {},
        37103: () => {},
        42905: () => {},
        43711: (e, n, t) => {
            "use strict";
            t.d(n, {
                GP: () => x,
                Rz: () => A,
                Sb: () => k,
                Y5: () => S,
                nN: () => b,
                vh: () => T,
                xm: () => f
            });
            var r, a = t(3648),
                s = t(80618),
                i = t(95704),
                o = t(15376).Buffer;

            function l() {
                let e = (0, a._)(["\n  query GetAllSlugs {\n    invitations(first: 100, where: { status: PUBLISH }) {\n      nodes {\n        slug\n      }\n    }\n  }\n"]);
                return l = function() {
                    return e
                }, e
            }

            function c() {
                let e = (0, a._)(["\n  query GetInvitation($slug: ID!) {\n    invitation(id: $slug, idType: SLUG) {\n      id\n      title\n      slug\n      modified\n      featuredImage {\n        node {\n          sourceUrl\n          altText\n        }\n      }\n      coupleDetails {\n        groomFirstName\n        groomFullName\n        groomPhoto {\n          node {\n            sourceUrl\n          }\n        }\n        groomParentLabel\n        groomParents\n        brideFirstName\n        brideFullName\n        bridePhoto {\n          node {\n            sourceUrl\n          }\n        }\n        brideParentLabel\n        brideParents\n      }\n      weddingDetails {\n        weddingDate\n        weddingDateDisplay\n        weddingTime\n        venueCity\n        blessingText\n      }\n      events {\n        event1Enabled\n        event1Name\n        event1Date\n        event1Time\n        event1Venue\n        event1MapLink\n        event1Type\n        event1DressCode\n        event1DressCodeText\n        event2Enabled\n        event2Name\n        event2Date\n        event2Time\n        event2Venue\n        event2MapLink\n        event2Type\n        event2DressCode\n        event2DressCodeText\n        event3Enabled\n        event3Name\n        event3Date\n        event3Time\n        event3Venue\n        event3MapLink\n        event3Type\n        event3DressCode\n        event3DressCodeText\n        event4Enabled\n        event4Name\n        event4Date\n        event4Time\n        event4Venue\n        event4MapLink\n        event4Type\n        event4DressCode\n        event4DressCodeText\n        event5Enabled\n        event5Name\n        event5Date\n        event5Time\n        event5Venue\n        event5MapLink\n        event5Type\n        event5DressCode\n        event5DressCodeText\n        event6Enabled\n        event6Name\n        event6Date\n        event6Time\n        event6Venue\n        event6MapLink\n        event6Type\n        event6DressCode\n        event6DressCodeText\n        event7Enabled\n        event7Name\n        event7Date\n        event7Time\n        event7Venue\n        event7MapLink\n        event7Type\n        event7DressCode\n        event7DressCodeText\n        event8Enabled\n        event8Name\n        event8Date\n        event8Time\n        event8Venue\n        event8MapLink\n        event8Type\n        event8DressCode\n        event8DressCodeText\n        event9Enabled\n        event9Name\n        event9Date\n        event9Time\n        event9Venue\n        event9MapLink\n        event9Type\n        event9DressCode\n        event9DressCodeText\n        event10Enabled\n        event10Name\n        event10Date\n        event10Time\n        event10Venue\n        event10MapLink\n        event10Type\n        event10DressCode\n        event10DressCodeText\n      }\n      gallery {\n        galleryPhoto1 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto2 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto3 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto4 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto5 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto6 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto7 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto8 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto9 {\n          node {\n            sourceUrl\n          }\n        }\n        galleryPhoto10 {\n          node {\n            sourceUrl\n          }\n        }\n      }\n      venue {\n        venueName\n        venueAddress\n        venueMapEmbed\n        venueDirectionsUrl\n      }\n      livestream {\n        livestreamEnabled\n        livestreamUrl\n      }\n      videoSection {\n        videoUrl\n        videoTitle\n        videoOrientation\n      }\n      rsvpSettings {\n        rsvpEmail\n        rsvpSubject\n      }\n      sectionVisibility {\n        showHero\n        showBlessing\n        showCouple\n        showCountdown\n        showEvents\n        showGallery\n        showVenue\n        showLivestream\n        showVideo\n        showRsvp\n        showMusic\n      }\n      backgroundMusic {\n        musicFile {\n          node {\n            mediaItemUrl\n          }\n        }\n      }\n      templateDesign {\n        invitationTemplate\n      }\n      christianElegance {\n        ceEnvelopeVideo {\n          node {\n            mediaItemUrl\n          }\n        }\n        ceEnvelopePoster {\n          node {\n            sourceUrl\n          }\n        }\n      }\n      shareCalendar {\n        whatsappMessage\n        calendarTitle\n        calendarDescription\n      }\n      seoMeta {\n        metaDescription\n      }\n    }\n  }\n"]);
                return c = function() {
                    return e
                }, e
            }

            function d() {
                let e = (0, a._)(["\n  query GetAllInvitationsMeta($first: Int!, $after: String) {\n    invitations(first: $first, after: $after, where: { status: PUBLISH }) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        id\n        slug\n        title\n        modified\n        date\n        status\n        coupleDetails {\n          groomFirstName\n          brideFirstName\n        }\n        weddingDetails {\n          weddingDate\n          weddingDateDisplay\n          venueCity\n        }\n        templateDesign {\n          invitationTemplate\n        }\n      }\n    }\n  }\n"]);
                return d = function() {
                    return e
                }, e
            }

            function p() {
                let e = (0, a._)(["\n  query GetClientGallery($first: Int!) {\n    invitations(first: $first, where: { status: PUBLISH }) {\n      nodes {\n        slug\n        featuredImage {\n          node {\n            sourceUrl\n            altText\n          }\n        }\n        coupleDetails {\n          groomFirstName\n          brideFirstName\n        }\n        weddingDetails {\n          venueCity\n        }\n        templateDesign {\n          invitationTemplate\n        }\n      }\n    }\n  }\n"]);
                return p = function() {
                    return e
                }, e
            }

            function u() {
                let e = (0, a._)(["\n  query GetBlogPosts($first: Int!, $after: String) {\n    posts(first: $first, after: $after, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        id\n        title\n        slug\n        date\n        excerpt\n        featuredImage {\n          node {\n            sourceUrl\n            altText\n          }\n        }\n        author {\n          node {\n            name\n            avatar {\n              url\n            }\n          }\n        }\n        categories {\n          nodes {\n            name\n            slug\n          }\n        }\n      }\n    }\n  }\n"]);
                return u = function() {
                    return e
                }, e
            }

            function m() {
                let e = (0, a._)(["\n  query GetBlogPost($slug: ID!) {\n    post(id: $slug, idType: SLUG) {\n      id\n      title\n      slug\n      date\n      modified\n      excerpt\n      content\n      featuredImage {\n        node {\n          sourceUrl\n          altText\n        }\n      }\n      author {\n        node {\n          name\n          avatar {\n            url\n          }\n        }\n      }\n      categories {\n        nodes {\n          name\n          slug\n        }\n      }\n      tags {\n        nodes {\n          name\n          slug\n        }\n      }\n      seo {\n        title\n        metaDesc\n        focusKeyword\n        canonicalUrl\n        opengraphTitle\n        opengraphDescription\n        opengraphImage\n        twitterTitle\n        twitterDescription\n      }\n    }\n  }\n"]);
                return m = function() {
                    return e
                }, e
            }

            function h() {
                let e = (0, a._)(["\n  query GetBlogPostsByCategory($categorySlug: String!, $first: Int!, $after: String) {\n    posts(first: $first, after: $after, where: { status: PUBLISH, categoryName: $categorySlug, orderby: { field: DATE, order: DESC } }) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        id\n        title\n        slug\n        date\n        excerpt\n        featuredImage {\n          node {\n            sourceUrl\n            altText\n          }\n        }\n        author {\n          node {\n            name\n            avatar {\n              url\n            }\n          }\n        }\n        categories {\n          nodes {\n            name\n            slug\n          }\n        }\n      }\n    }\n  }\n"]);
                return h = function() {
                    return e
                }, e
            }

            function g() {
                let e = (0, a._)(["\n  query GetAllCategories {\n    categories(first: 100, where: { hideEmpty: true }) {\n      nodes {\n        name\n        slug\n        count\n      }\n    }\n  }\n"]);
                return g = function() {
                    return e
                }, e
            }

            function _() {
                let e = (0, a._)(["\n  query GetAllPostSlugs {\n    posts(first: 500, where: { status: PUBLISH }) {\n      nodes {\n        slug\n      }\n    }\n  }\n"]);
                return _ = function() {
                    return e
                }, e
            }
            let v = i.env.WORDPRESS_GRAPHQL_URL || "https://invite.myshaadhilink.in/graphql",
                y = null == (r = i.env.WORDPRESS_HOST_OVERRIDE) ? void 0 : r.trim();

            function f(e) {
                if (!e) return [];
                let n = [];
                for (let t = 1; t <= 10; t++) {
                    let r = e["event".concat(t, "Enabled")],
                        a = e["event".concat(t, "Name")];
                    r && a && n.push({
                        name: a,
                        date: e["event".concat(t, "Date")] || "",
                        time: e["event".concat(t, "Time")] || "",
                        venue: e["event".concat(t, "Venue")] || "",
                        mapLink: e["event".concat(t, "MapLink")] || "",
                        type: (e["event".concat(t, "Type")] || ["other"])[0] || "other",
                        dressCode: e["event".concat(t, "DressCode")] || !1,
                        dressCodeText: e["event".concat(t, "DressCodeText")] || ""
                    })
                }
                return n
            }

            function x(e) {
                if (!e) return [];
                let n = [];
                for (let r = 1; r <= 10; r++) {
                    var t;
                    let a = e["galleryPhoto".concat(r)];
                    (null == a || null == (t = a.node) ? void 0 : t.sourceUrl) && n.push(a.node.sourceUrl)
                }
                return n
            }

            function b(e, n, t) {
                if (e) {
                    let r = function(e) {
                        if (!e) return null;
                        let n = e.trim();
                        if (!n) return null;
                        if (n.includes("/maps/embed") || n.startsWith("<")) return n;
                        let t = n.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
                        if (t) return "https://www.google.com/maps?q=".concat(t[1], ",").concat(t[2], "&output=embed");
                        let r = n.match(/\/place\/([^/@]+)/);
                        return r ? "https://www.google.com/maps?q=".concat(encodeURIComponent(r[1]), "&output=embed") : "https://www.google.com/maps?q=".concat(encodeURIComponent(n), "&output=embed")
                    }(e);
                    if (r && (r.includes("maps.app.goo.gl") || r.includes("goo.gl"))) {
                        let e = n ? n + (t ? ", " + t : "") : t || "";
                        return e ? "https://www.google.com/maps?q=".concat(encodeURIComponent(e), "&output=embed") : null
                    }
                    return r
                }
                let r = n ? n + (t ? ", " + t : "") : t || "";
                return r ? "https://www.google.com/maps?q=".concat(encodeURIComponent(r), "&output=embed") : null
            }

            function j(e) {
                if (!e) return "";
                let n = e.trim(),
                    t = n;
                return (8 === n.length && /^\d{8}$/.test(n) && (t = "".concat(n.slice(0, 4), "-").concat(n.slice(4, 6), "-").concat(n.slice(6, 8))), t.includes("T")) ? t : "".concat(t, "T12:00:00")
            }
            new s.l4(v, {
                fetch: y ? function(e, n) {
                    let r = t(89220),
                        a = new URL("string" == typeof e ? e : e instanceof URL ? e.href : e.url),
                        s = (null == n ? void 0 : n.body) ? String(n.body) : "";
                    return new Promise((e, t) => {
                        let i = r.request({
                            hostname: a.hostname,
                            port: 443,
                            path: a.pathname + a.search,
                            method: (null == n ? void 0 : n.method) || "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Host: y,
                                "Content-Length": o.byteLength(s)
                            },
                            rejectUnauthorized: !1,
                            servername: y,
                            timeout: 1e4
                        }, n => {
                            let t = "";
                            n.on("data", e => t += e), n.on("end", () => {
                                e(new Response(t, {
                                    status: n.statusCode || 200,
                                    headers: n.headers || {}
                                }))
                            })
                        });
                        i.on("error", t), i.on("timeout", () => {
                            i.destroy(), t(Error("Request timeout"))
                        }), s && i.write(s), i.end()
                    })
                } : (e, n) => {
                    let t = new AbortController,
                        r = setTimeout(() => t.abort(), 1e4);
                    return fetch(e, { ...n,
                        signal: t.signal
                    }).finally(() => clearTimeout(r))
                }
            }), (0, s.J1)(l()), (0, s.J1)(c()), (0, s.J1)(d()), (0, s.J1)(p()), (0, s.J1)(u()), (0, s.J1)(m()), (0, s.J1)(h()), (0, s.J1)(g()), (0, s.J1)(_());
            let w = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                N = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

            function k(e) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "full",
                    t = j(e);
                if (!t) return "";
                let r = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
                if (!r) return t;
                let a = new Date(Date.UTC(+r[1], r[2] - 1, +r[3], 12)),
                    s = "".concat(N[a.getUTCMonth()], " ").concat(a.getUTCDate(), ", ").concat(a.getUTCFullYear());
                return "short" === n ? s : "".concat(w[a.getUTCDay()], ", ").concat(s)
            }

            function C(e) {
                let n = j(e);
                if (!n) return null;
                let t = n.match(/^(\d{4})-(\d{2})-(\d{2})/);
                return t ? {
                    year: +t[1],
                    month: +t[2],
                    day: +t[3]
                } : null
            }

            function A(e, n) {
                let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 120,
                    r = C(e);
                if (r) {
                    let {
                        hours: e,
                        minutes: t
                    } = T(n), a = String(e).padStart(2, "0"), s = String(t).padStart(2, "0");
                    return "".concat(r.year, "-").concat(String(r.month).padStart(2, "0"), "-").concat(String(r.day).padStart(2, "0"), "T").concat(a, ":").concat(s, ":00")
                }
                return new Date(Date.now() + 864e5 * t).toISOString()
            }

            function S(e, n, t) {
                let r = C(e);
                if (!r) return "";
                let a = r.year,
                    s = String(r.month).padStart(2, "0"),
                    i = String(r.day).padStart(2, "0"),
                    o = String(n).padStart(2, "0"),
                    l = String(t).padStart(2, "0");
                return "".concat(a).concat(s).concat(i, "T").concat(o).concat(l, "00")
            }

            function T(e) {
                if (!e) return {
                    hours: 12,
                    minutes: 0
                };
                let n = e.trim().toUpperCase(),
                    t = n.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
                if (t) {
                    var r;
                    let e = parseInt(t[1], 10),
                        n = parseInt(t[2], 10),
                        a = null == (r = t[3]) ? void 0 : r.toUpperCase();
                    return "PM" === a && 12 !== e && (e += 12), "AM" === a && 12 === e && (e = 0), {
                        hours: e,
                        minutes: n
                    }
                }
                let a = n.match(/^(\d{1,2}):(\d{2})/);
                return a ? {
                    hours: parseInt(a[1], 10),
                    minutes: parseInt(a[2], 10)
                } : {
                    hours: 12,
                    minutes: 0
                }
            }
        },
        43949: () => {},
        46773: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => en
            });
            var r = t(95155);
            t(6240);
            var a = t(12115),
                s = t(19882),
                i = t(62996),
                o = t(62994),
                l = t(92691),
                c = t(47605),
                d = t(55580),
                p = t(9579),
                u = t.n(p),
                m = t(97747),
                h = t.n(m),
                g = t(49521),
                _ = t.n(g),
                v = t(55122),
                y = t.n(v),
                f = t(39957),
                x = t(36117),
                b = t.n(x),
                j = t(43711),
                w = t(83457);

            function N(e) {
                let {
                    revealText: n,
                    threshold: t = .5,
                    onReveal: s
                } = e, i = (0, a.useRef)(null), o = (0, a.useRef)(null), [l, c] = (0, a.useState)(!1), d = (0, a.useRef)(!1), p = (0, a.useRef)(!1), u = (0, a.useRef)(null), m = (0, a.useRef)(1), h = (0, a.useCallback)(() => {
                    let e = i.current,
                        n = o.current;
                    if (!e || !n) return;
                    let t = n.getBoundingClientRect(),
                        r = window.devicePixelRatio || 1;
                    m.current = r, e.width = t.width * r, e.height = t.height * r, e.style.width = "".concat(t.width, "px"), e.style.height = "".concat(t.height, "px");
                    let a = e.getContext("2d");
                    if (!a) return;
                    a.scale(r, r);
                    let s = a.createLinearGradient(0, 0, t.width, t.height);
                    s.addColorStop(0, "#c4848d"), s.addColorStop(.5, "#d4a0a8"), s.addColorStop(1, "#b5737e"), a.fillStyle = s, a.beginPath(), a.roundRect(0, 0, t.width, t.height, 24), a.fill();
                    let l = Math.max(Math.min(.045 * t.width, 15), 12);
                    a.fillStyle = "#ffffff", a.font = "600 ".concat(l, "px system-ui, -apple-system, sans-serif"), a.textAlign = "center", a.textBaseline = "middle", a.shadowColor = "rgba(0, 0, 0, 0.15)", a.shadowBlur = 4, a.fillText("Scratch to Reveal the Date", t.width / 2, t.height / 2), a.shadowColor = "transparent", a.shadowBlur = 0, a.fillStyle = "rgba(255, 255, 255, 0.3)";
                    for (let e = 0; e < 25; e++) a.beginPath(), a.arc(Math.random() * t.width, Math.random() * t.height, 1 + 1.5 * Math.random(), 0, 2 * Math.PI), a.fill()
                }, []);
                (0, a.useEffect)(() => {
                    h();
                    let e = () => {
                        l || h()
                    };
                    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, [h, l]);
                let g = e => {
                        let n = i.current;
                        if (!n) return null;
                        let t = n.getBoundingClientRect();
                        return "touches" in e && e.touches[0] ? {
                            x: e.touches[0].clientX - t.left,
                            y: e.touches[0].clientY - t.top
                        } : "clientX" in e ? {
                            x: e.clientX - t.left,
                            y: e.clientY - t.top
                        } : null
                    },
                    _ = (0, a.useCallback)((e, n) => {
                        let t = i.current;
                        if (!t || l) return;
                        let r = t.getContext("2d");
                        r && (r.globalCompositeOperation = "destination-out", u.current && (r.beginPath(), r.moveTo(u.current.x, u.current.y), r.lineTo(e, n), r.lineWidth = 36, r.lineCap = "round", r.lineJoin = "round", r.stroke()), r.beginPath(), r.arc(e, n, 18, 0, 2 * Math.PI), r.fill(), u.current = {
                            x: e,
                            y: n
                        }, v())
                    }, [l]),
                    v = (0, a.useCallback)(() => {
                        let e = i.current;
                        if (!e || d.current) return;
                        let n = e.getContext("2d");
                        if (!n) return;
                        let r = n.getImageData(0, 0, e.width, e.height).data,
                            a = 0,
                            o = r.length / 4;
                        for (let e = 3; e < r.length; e += 16) 0 === r[e] && a++;
                        a / (o / 4) >= t && (d.current = !0, null == s || s(), setTimeout(() => c(!0), 800))
                    }, [t, s]),
                    y = e => {
                        e.preventDefault(), p.current = !0;
                        let n = g(e);
                        n && (u.current = n, _(n.x, n.y))
                    },
                    f = e => {
                        if (!p.current) return;
                        e.preventDefault();
                        let n = g(e);
                        n && _(n.x, n.y)
                    },
                    x = () => {
                        p.current = !1, u.current = null
                    };
                return (0, r.jsxs)("div", {
                    ref: o,
                    className: "ce-scratch",
                    style: {
                        position: "relative",
                        borderRadius: "24px",
                        overflow: "hidden",
                        marginBottom: "1rem",
                        background: "linear-gradient(135deg, rgba(181, 115, 126, 0.06) 0%, rgba(181, 115, 126, 0.02) 100%)",
                        border: "1px solid rgba(181, 115, 126, 0.12)",
                        userSelect: "none",
                        WebkitUserSelect: "none",
                        touchAction: "none"
                    },
                    children: [(0, r.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "0.65rem 1.25rem",
                            fontFamily: "var(--ce-font-serif)",
                            fontSize: "var(--ce-text-base)",
                            color: "var(--ce-gold)",
                            fontWeight: 500,
                            textAlign: "center",
                            letterSpacing: "0.02em",
                            transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                            transform: l ? "scale(1.08)" : "scale(1)"
                        },
                        children: n
                    }), !l && (0, r.jsx)("canvas", {
                        ref: i,
                        style: {
                            position: "absolute",
                            inset: 0,
                            cursor: "grab",
                            borderRadius: "24px"
                        },
                        onMouseDown: y,
                        onMouseMove: f,
                        onMouseUp: x,
                        onMouseLeave: x,
                        onTouchStart: y,
                        onTouchMove: f,
                        onTouchEnd: x
                    })]
                })
            }
            let k = "/assets/christian-elegance/scatter-petal-1.png",
                C = [{
                    x: "2%",
                    size: 22,
                    rotate: -20,
                    opacity: .75
                }, {
                    x: "9%",
                    size: 18,
                    rotate: 35,
                    opacity: .65
                }, {
                    x: "16%",
                    size: 24,
                    rotate: -45,
                    opacity: .7
                }, {
                    x: "23%",
                    size: 16,
                    rotate: 70,
                    opacity: .6
                }, {
                    x: "30%",
                    size: 20,
                    rotate: -10,
                    opacity: .75
                }, {
                    x: "37%",
                    size: 22,
                    rotate: 50,
                    opacity: .65
                }, {
                    x: "44%",
                    size: 18,
                    rotate: -65,
                    opacity: .7
                }, {
                    x: "51%",
                    size: 26,
                    rotate: 25,
                    opacity: .75
                }, {
                    x: "58%",
                    size: 16,
                    rotate: -40,
                    opacity: .6
                }, {
                    x: "65%",
                    size: 24,
                    rotate: 60,
                    opacity: .7
                }, {
                    x: "72%",
                    size: 20,
                    rotate: -15,
                    opacity: .75
                }, {
                    x: "79%",
                    size: 18,
                    rotate: 45,
                    opacity: .65
                }, {
                    x: "86%",
                    size: 22,
                    rotate: -30,
                    opacity: .7
                }, {
                    x: "93%",
                    size: 20,
                    rotate: 55,
                    opacity: .65
                }, {
                    x: "5%",
                    size: 14,
                    rotate: 80,
                    opacity: .5
                }, {
                    x: "19%",
                    size: 15,
                    rotate: -55,
                    opacity: .5
                }, {
                    x: "33%",
                    size: 14,
                    rotate: 30,
                    opacity: .45
                }, {
                    x: "48%",
                    size: 16,
                    rotate: -70,
                    opacity: .5
                }, {
                    x: "62%",
                    size: 14,
                    rotate: 40,
                    opacity: .45
                }, {
                    x: "76%",
                    size: 15,
                    rotate: -25,
                    opacity: .5
                }, {
                    x: "90%",
                    size: 14,
                    rotate: 65,
                    opacity: .45
                }],
                A = [{
                    targetX: "5%",
                    targetY: "20%",
                    size: 34,
                    rotate: -25,
                    opacity: .45
                }, {
                    targetX: "88%",
                    targetY: "18%",
                    size: 28,
                    rotate: 140,
                    opacity: .4
                }, {
                    targetX: "3%",
                    targetY: "35%",
                    size: 30,
                    rotate: 80,
                    opacity: .4
                }, {
                    targetX: "92%",
                    targetY: "32%",
                    size: 26,
                    rotate: -60,
                    opacity: .35
                }, {
                    targetX: "2%",
                    targetY: "54%",
                    size: 32,
                    rotate: -110,
                    opacity: .3
                }, {
                    targetX: "90%",
                    targetY: "58%",
                    size: 26,
                    rotate: 170,
                    opacity: .3
                }];

            function S(e) {
                let {
                    weddingDate: n
                } = e, [t, s] = (0, a.useState)({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
                (0, a.useEffect)(() => {
                    let e = b()((0, j.Rz)(n, null)),
                        t = () => {
                            let n = e.diff(b()(), "second");
                            if (n <= 0) return void s({
                                days: 0,
                                hours: 0,
                                minutes: 0,
                                seconds: 0
                            });
                            s({
                                days: Math.floor(n / 86400),
                                hours: Math.floor(n % 86400 / 3600),
                                minutes: Math.floor(n % 3600 / 60),
                                seconds: n % 60
                            })
                        };
                    t();
                    let r = setInterval(t, 1e3);
                    return () => clearInterval(r)
                }, [n]);
                let i = [{
                    value: t.days,
                    label: "Days"
                }, {
                    value: t.hours,
                    label: "Hours"
                }, {
                    value: t.minutes,
                    label: "Minutes"
                }, {
                    value: t.seconds,
                    label: "Seconds"
                }];
                return (0, r.jsx)("div", {
                    className: "flex gap-2 sm:gap-3 md:gap-6 justify-center",
                    children: i.map(e => (0, r.jsxs)("div", {
                        className: "flex flex-col items-center",
                        children: [(0, r.jsx)("div", {
                            className: "ce-countdown-unit",
                            children: (0, r.jsx)("span", {
                                className: "ce-countdown-value",
                                children: e.value.toString().padStart(2, "0")
                            })
                        }), (0, r.jsx)("span", {
                            className: "ce-countdown-label",
                            children: e.label
                        })]
                    }, e.label))
                })
            }

            function T(e) {
                let {
                    guestName: n,
                    isRevealed: t = !0
                } = e, i = (0, a.useRef)(null), o = (0, s.d)(), {
                    coupleDetails: l,
                    weddingDetails: d
                } = o, [p, u] = (0, a.useState)(!1);
                (0, a.useEffect)(() => u(!0), []);
                let m = (null == l ? void 0 : l.groomFirstName) || "Groom",
                    h = (null == l ? void 0 : l.brideFirstName) || "Bride",
                    g = (0, a.useCallback)(() => {
                        if (!i.current) return;
                        let e = i.current.querySelectorAll(".ce-hero__landing-petal");
                        e.forEach((n, t) => {
                            let r = 2 * Math.PI * t / e.length + (Math.random() - .5) * .5,
                                a = 80 + 120 * Math.random(),
                                s = Math.cos(r) * a,
                                i = Math.sin(r) * a - 60;
                            c.Ay.to(n, {
                                x: "+=".concat(s),
                                y: "+=".concat(i),
                                rotation: "+=".concat(180 + 360 * Math.random()),
                                scale: .3,
                                opacity: 0,
                                duration: 1.2 + .6 * Math.random(),
                                delay: .04 * t,
                                ease: "power2.out"
                            })
                        })
                    }, []);
                return (0, f.L)(() => {
                    if (!p || !t) return;
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "expo.out"
                        }
                    });
                    c.Ay.set(".ce-hero__floral-corner--tl", {
                        opacity: .85
                    }), c.Ay.set(".ce-hero__floral-corner--tr", {
                        opacity: .85
                    }), c.Ay.set(".ce-hero__content-top", {
                        y: 500
                    }), c.Ay.set(".ce-hero__aisle-bg", {
                        scale: 1.15
                    }), c.Ay.set(".ce-hero__content-bottom", {
                        y: 300
                    }), e.to(".ce-hero__content-top", {
                        y: 0,
                        duration: 4,
                        ease: "power2.inOut"
                    }, .5), e.to(".ce-hero__aisle-bg", {
                        scale: 1,
                        duration: 5,
                        ease: "power2.inOut"
                    }, 0), e.to(".ce-hero__content-bottom", {
                        y: 0,
                        duration: 4,
                        ease: "power2.inOut"
                    }, 1.5), i.current.querySelectorAll(".ce-hero-petal").forEach((n, t) => {
                        let r = A[t];
                        if (!r) return;
                        let a = 1.5 + .5 * t,
                            s = 3 + +Math.random(),
                            i = t % 2 == 0 ? 1 : -1;
                        e.fromTo(n, {
                            top: "-8%",
                            opacity: 0
                        }, {
                            top: r.targetY,
                            opacity: r.opacity,
                            duration: s,
                            ease: "power1.out"
                        }, a), e.fromTo(n, {
                            x: 40 * i
                        }, {
                            x: -15 * i,
                            duration: s,
                            ease: "sine.inOut"
                        }, a), e.fromTo(n, {
                            rotation: r.rotate - 80
                        }, {
                            rotation: r.rotate,
                            duration: s,
                            ease: "power1.out"
                        }, a)
                    }), i.current.querySelectorAll(".ce-hero__landing-petal").forEach((n, t) => {
                        let r = C[t];
                        if (!r) return;
                        let a = 5.5 + .3 * t,
                            s = 2 + +Math.random(),
                            i = t % 2 == 0 ? 1 : -1;
                        e.fromTo(n, {
                            y: -(400 + 200 * Math.random()),
                            opacity: 0,
                            rotation: r.rotate - 90 * i
                        }, {
                            y: 0,
                            opacity: r.opacity,
                            rotation: r.rotate,
                            duration: s,
                            ease: "power1.in"
                        }, a), e.fromTo(n, {
                            x: i * (30 + 30 * Math.random())
                        }, {
                            x: 0,
                            duration: s,
                            ease: "sine.inOut"
                        }, a), e.fromTo(n, {
                            scaleY: 1
                        }, {
                            scaleY: .85,
                            duration: .15,
                            ease: "power2.in"
                        }, a + s - .15), e.to(n, {
                            scaleY: 1,
                            duration: .3,
                            ease: "elastic.out(1, 0.5)"
                        }, a + s)
                    }), c.Ay.to(".ce-hero__aisle-bg", {
                        scale: 1.02,
                        duration: 20,
                        repeat: -1,
                        yoyo: !0,
                        ease: "sine.inOut",
                        delay: 6
                    })
                }, {
                    scope: i,
                    dependencies: [p, t]
                }), (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-hero {\n    position: relative;\n    min-height: 100vh;\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    justify-content: center;\n    overflow: hidden;\n    background: linear-gradient(180deg, var(--ce-cream) 0%, var(--ce-white) 50%, var(--ce-cream) 100%);\n  }\n\n  /* Floral corner decorations */\n  .ce-hero__floral-corner {\n    position: absolute;\n    pointer-events: none;\n    z-index: 5;\n  }\n\n  .ce-hero__floral-corner img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n  }\n\n  /* Top-left: natural orientation (flowers point down-right into the page) */\n  .ce-hero__floral-corner--tl {\n    top: -0.5rem;\n    left: -0.5rem;\n    width: clamp(130px, 38vw, 220px);\n    height: clamp(130px, 38vw, 220px);\n    opacity: 0.85;\n  }\n\n  /* Top-right: flipped horizontally (flowers point down-left, mirroring TL) */\n  .ce-hero__floral-corner--tr {\n    top: -0.5rem;\n    right: -0.5rem;\n    width: clamp(130px, 38vw, 220px);\n    height: clamp(130px, 38vw, 220px);\n    opacity: 0.85;\n    transform: scaleX(-1);\n  }\n\n  /* Content */\n  .ce-hero__content {\n    position: relative;\n    z-index: 10;\n    text-align: center;\n    padding: clamp(1rem, 3vw, 2rem) 1rem;\n    max-width: 64rem;\n    width: 100%;\n    margin: 0 auto;\n  }\n\n  /* Cross */\n  .ce-hero__cross {\n    margin-bottom: 1rem;\n    display: flex;\n    justify-content: center;\n  }\n\n  .ce-hero__cross img {\n    width: 72px;\n    height: 72px;\n    object-fit: contain;\n    will-change: transform, opacity, filter;\n  }\n\n  @media (min-width: 640px) {\n    .ce-hero__cross img {\n      width: 88px;\n      height: 88px;\n    }\n  }\n\n  /* Subtitle */\n  .ce-hero__subtitle {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-2xl);\n    color: var(--ce-gold);\n    margin-bottom: 0.75rem;\n    will-change: clip-path, opacity;\n  }\n\n  /* Title — Cormorant Garamond italic for elegance */\n  .ce-hero__title {\n    font-family: var(--ce-font-display, 'Cormorant Garamond'), serif;\n    font-size: var(--ce-text-4xl);\n    font-weight: 300;\n    font-style: italic;\n    color: #b5737e;\n    margin-bottom: 0.75rem;\n    letter-spacing: 0.02em;\n    line-height: 1.2;\n    padding: 0 0.5rem;\n    will-change: clip-path, opacity, letter-spacing;\n  }\n\n  /* Names */\n  .ce-hero__names {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-5xl);\n    color: var(--ce-black);\n    margin-bottom: 0.5rem;\n    line-height: 1.2;\n    will-change: transform, opacity, filter;\n  }\n\n  .ce-hero__ampersand {\n    color: var(--ce-gold);\n  }\n\n  /* ── Aisle Walk Illustration ── */\n  .ce-hero__aisle-wrap {\n    position: relative;\n    width: 100%;\n    z-index: 10;\n  }\n\n  .ce-hero__aisle-bg {\n    width: 100%;\n    will-change: transform, opacity, filter;\n    aspect-ratio: 1.05 / 1;\n    background-image: url('/assets/christian-elegance/aisle-walk.png');\n    background-size: 150% auto;\n    background-position: center 35%;\n    background-repeat: no-repeat;\n  }\n\n  @media (min-width: 640px) {\n    .ce-hero__aisle-bg {\n      aspect-ratio: 1.4 / 1;\n      background-size: 145% auto;\n    }\n  }\n\n  @media (min-width: 1024px) {\n    .ce-hero__aisle-bg {\n      aspect-ratio: 2 / 1;\n      background-size: 130% auto;\n    }\n  }\n\n  /* Floral divider — tight under the aisle image */\n  .ce-hero__divider {\n    display: flex;\n    justify-content: center;\n    margin: 0;\n  }\n\n  .ce-hero__divider img {\n    width: clamp(150px, 45vw, 260px);\n    height: auto;\n    object-fit: contain;\n  }\n\n  /* Bottom content — no top padding, tight to aisle */\n  .ce-hero__content-bottom {\n    padding-top: 0;\n    padding-bottom: 1.5rem;\n  }\n\n  /* Date reveal — proper breathing room above and below */\n  .ce-hero__date-section {\n    margin-top: 0.75rem;\n    margin-bottom: 2.5rem;\n  }\n\n  .ce-hero__date-heading {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-3xl);\n    color: var(--ce-black);\n    margin-bottom: 0.75rem;\n    line-height: 1.2;\n  }\n\n  /* Invitation message */\n  .ce-hero__invite-msg {\n    text-align: center;\n    margin-bottom: 2rem;\n    padding: 0 1.5rem;\n  }\n\n  .ce-hero__invite-msg p {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-base);\n    font-style: italic;\n    color: rgba(21, 21, 21, 0.6);\n    line-height: 1.7;\n    margin: 0;\n  }\n\n  @media (min-width: 640px) {\n    .ce-hero__invite-msg p { font-size: var(--ce-text-lg); }\n  }\n\n  /* Countdown — clearly separate from date reveal */\n  .ce-hero__countdown-section {\n    margin-bottom: 2rem;\n  }\n\n  /* Date text */\n  .ce-hero__date-text {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-lg);\n    color: rgba(21, 21, 21, 0.8);\n    margin-bottom: 1.5rem;\n    text-align: center;\n  }\n\n  /* Countdown wrapper */\n  .ce-hero__countdown-wrap {\n    margin-bottom: 1rem;\n    padding: 0.75rem 1.25rem;\n    background: linear-gradient(135deg, rgba(0,0,0,0.05) 0%, transparent 100%);\n    border-radius: var(--ce-radius-xl);\n    backdrop-filter: blur(4px);\n    border: 1px solid rgba(181, 115, 126, 0.2);\n    position: relative;\n    overflow: visible;\n  }\n\n  /* Petal shelf — positioned at the top edge of the scratch card */\n  .ce-hero__petal-shelf {\n    position: absolute;\n    top: -14px;\n    left: -10px;\n    right: -10px;\n    height: 30px;\n    pointer-events: none;\n    z-index: 10;\n    overflow: visible;\n  }\n\n  .ce-hero__landing-petal {\n    position: absolute;\n    bottom: 0;\n    will-change: transform;\n  }\n\n  .ce-hero__countdown-label {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-base);\n    color: rgba(21, 21, 21, 0.7);\n    margin-bottom: 0.75rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-hero__countdown-wrap { padding: 1.5rem 2rem; }\n  }\n\n  /* Countdown unit */\n  .ce-countdown-unit {\n    width: 3.5rem;\n    height: 3.5rem;\n    background: linear-gradient(135deg, rgba(181, 115, 126, 0.3) 0%, rgba(181, 115, 126, 0.1) 100%);\n    backdrop-filter: blur(4px);\n    border-radius: 0.75rem;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border: 1px solid rgba(181, 115, 126, 0.4);\n    box-shadow: var(--ce-shadow-gold);\n  }\n\n  .ce-countdown-value {\n    font-family: var(--ce-font-serif);\n    font-weight: 700;\n    font-size: var(--ce-text-xl);\n    color: var(--ce-gold);\n  }\n\n  .ce-countdown-label {\n    font-size: 0.625rem;\n    color: rgba(181, 115, 126, 0.7);\n    margin-top: 0.5rem;\n    text-transform: uppercase;\n    letter-spacing: 0.1em;\n    font-weight: 500;\n  }\n\n  @media (min-width: 640px) {\n    .ce-countdown-unit { width: 4rem; height: 4rem; }\n    .ce-countdown-value { font-size: var(--ce-text-2xl); }\n  }\n\n  @media (min-width: 768px) {\n    .ce-countdown-unit { width: 5rem; height: 5rem; }\n    .ce-countdown-value { font-size: var(--ce-text-3xl); }\n  }\n\n  /* Scroll indicator */\n  .ce-hero__scroll {\n    position: absolute;\n    bottom: 1.5rem;\n    left: 50%;\n    transform: translateX(-50%);\n    animation: bounce 2s ease-in-out infinite;\n  }\n\n  /* ── Entry overlay — lives INSIDE the hero ── */\n  .ce-hero__entry {\n    position: absolute;\n    inset: 0;\n    z-index: 100;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: linear-gradient(180deg, #fdfbf7 0%, #f5e6e0 50%, #fdfbf7 100%);\n    pointer-events: auto;\n  }\n\n  .ce-hero__entry-center {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n    padding: 0 2rem;\n    z-index: 10;\n    margin-top: -15vh;\n  }\n\n  .ce-hero__entry-message {\n    font-family: var(--ce-font-display, 'Cormorant Garamond'), serif;\n    font-size: clamp(0.9rem, 4vw, 1.15rem);\n    font-weight: 300;\n    font-style: italic;\n    color: rgba(21, 21, 21, 0.5);\n    line-height: 1.65;\n    max-width: 280px;\n    margin-bottom: 1rem;\n  }\n\n  .ce-hero__entry-names {\n    font-family: var(--ce-font-script);\n    font-size: clamp(2.5rem, 11vw, 4rem);\n    color: var(--ce-black);\n    line-height: 1.15;\n    margin-bottom: 1.25rem;\n  }\n\n  .ce-hero__entry-amp {\n    color: var(--ce-gold);\n  }\n\n  .ce-hero__entry-cta {\n    padding: 0.65rem 2rem;\n    background-color: var(--ce-gold);\n    color: white;\n    font-family: var(--ce-font-body);\n    font-weight: 500;\n    font-size: 0.78rem;\n    border: none;\n    border-radius: 50px;\n    cursor: pointer;\n    letter-spacing: 0.04em;\n    box-shadow: 0 4px 20px rgba(181, 115, 126, 0.25);\n    animation: ce-entry-pulse 2.5s ease-in-out infinite;\n  }\n\n  @keyframes ce-entry-pulse {\n    0%, 100% { transform: scale(1); }\n    50% { transform: scale(1.03); }\n  }\n\n  .ce-hero__entry-cta:active {\n    animation: none;\n    transform: scale(0.97);\n  }\n\n  /* Hidden when entry is open (invitation revealed) */\n  .ce-hero__entry--hidden {\n    pointer-events: none;\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        ref: i,
                        className: "ce-hero",
                        "aria-label": "Wedding hero",
                        children: [(0, r.jsx)("div", {
                            className: "ce-hero__petals",
                            "aria-hidden": "true",
                            style: {
                                position: "absolute",
                                inset: 0,
                                overflow: "hidden",
                                pointerEvents: "none",
                                zIndex: 4
                            },
                            children: A.map((e, n) => (0, r.jsx)("img", {
                                src: k,
                                alt: "",
                                className: "ce-hero-petal",
                                "data-target-x": e.targetX,
                                "data-target-y": e.targetY,
                                style: {
                                    position: "absolute",
                                    left: e.targetX,
                                    top: "-5%",
                                    width: "".concat(e.size, "px"),
                                    height: "auto",
                                    opacity: 0,
                                    transform: "rotate(".concat(e.rotate - 60, "deg)"),
                                    willChange: "transform"
                                }
                            }, n))
                        }), (0, r.jsx)("div", {
                            className: "ce-hero__floral-corner ce-hero__floral-corner--tl",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("img", {
                                src: "/assets/christian-elegance/floral-corner.png",
                                alt: ""
                            })
                        }), (0, r.jsx)("div", {
                            className: "ce-hero__floral-corner ce-hero__floral-corner--tr",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("img", {
                                src: "/assets/christian-elegance/floral-corner.png",
                                alt: ""
                            })
                        }), (0, r.jsxs)("div", {
                            className: "ce-hero__content ce-hero__content-top",
                            children: [(0, r.jsx)("div", {
                                className: "ce-hero__cross",
                                children: (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/cross-watercolor.png",
                                    alt: "Christian Cross"
                                })
                            }), ((null == l ? void 0 : l.groomParents) || (null == l ? void 0 : l.brideParents)) && (0, r.jsx)("p", {
                                className: "ce-hero__subtitle",
                                children: "Together with our families"
                            }), (0, r.jsx)("h1", {
                                className: "ce-hero__title",
                                children: "shashank-nikitha-wedding-invitation" === o.slug ? "We Are Getting Married" : "They Are Getting Married"
                            }), (0, r.jsxs)("h2", {
                                className: "ce-hero__names",
                                children: [m, " ", (0, r.jsx)("span", {
                                    className: "ce-hero__ampersand",
                                    children: "&"
                                }), " ", h]
                            })]
                        }), (0, r.jsx)("div", {
                            className: "ce-hero__aisle-wrap",
                            children: (0, r.jsx)("div", {
                                className: "ce-hero__aisle-bg",
                                role: "img",
                                "aria-label": "Couple walking down the aisle"
                            })
                        }), (0, r.jsxs)("div", {
                            className: "ce-hero__content ce-hero__content-bottom",
                            children: [(0, r.jsx)("div", {
                                className: "ce-hero__divider",
                                children: (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/floral-divider.png",
                                    alt: ""
                                })
                            }), (0, r.jsxs)("div", {
                                className: "ce-hero__date-section",
                                children: [(0, r.jsx)("h3", {
                                    className: "ce-hero__date-heading",
                                    children: "Save the Date"
                                }), (0, r.jsxs)("div", {
                                    style: {
                                        position: "relative"
                                    },
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-hero__petal-shelf",
                                        "aria-hidden": "true",
                                        children: C.map((e, n) => (0, r.jsx)("img", {
                                            src: k,
                                            alt: "",
                                            className: "ce-hero__landing-petal",
                                            style: {
                                                left: e.x,
                                                width: "".concat(e.size, "px"),
                                                height: "auto",
                                                opacity: 0,
                                                transform: "rotate(".concat(e.rotate, "deg)")
                                            }
                                        }, n))
                                    }), (0, r.jsx)(N, {
                                        revealText: (null == d ? void 0 : d.weddingDateDisplay) || "Saturday, June 15, 2026",
                                        onReveal: g
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "ce-hero__invite-msg",
                                hidden: "shashank-nikitha-wedding-invitation" === o.slug,
                                children: "joel-susan-wedding-invitation-bride" === o.slug ? (0, r.jsx)("p", {
                                    children: "Joyfully request the honor of your presence along with your family at the Holy Matrimony of our Daughter"
                                }) : "joel-susan-wedding-invitation" === o.slug ? (0, r.jsx)("p", {
                                    children: "Joyfully request the honor of your presence along with your family at the Holy Matrimony of our Son"
                                }) : o.brideFirst ? (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("p", {
                                        children: "Joyfully request the honor of your presence along with your family at the Holy Matrimony of our Daughter"
                                    }), (0, r.jsx)("p", {
                                        children: "Solicit your gracious presence on the auspicious occasion of the Holy Matrimony of their Son"
                                    })]
                                }) : (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("p", {
                                        children: "Joyfully request the honor of your presence along with your family at the Holy Matrimony of our Son"
                                    }), (0, r.jsx)("p", {
                                        children: "Solicit your gracious presence on the auspicious occasion of the Holy Matrimony of their daughter"
                                    })]
                                })
                            }), (null == d ? void 0 : d.weddingDate) && (0, r.jsx)("div", {
                                className: "ce-hero__countdown-section",
                                children: (0, r.jsxs)("div", {
                                    className: "ce-hero__countdown-wrap",
                                    children: [(0, r.jsx)("p", {
                                        className: "ce-hero__countdown-label",
                                        children: "Counting down to our special day"
                                    }), (0, r.jsx)(S, {
                                        weddingDate: d.weddingDate
                                    })]
                                })
                            }), (0, r.jsx)("div", {
                                className: "ce-hero__cta",
                                children: (0, r.jsxs)("button", {
                                    onClick: () => {
                                        var e;
                                        null == (e = document.getElementById("story")) || e.scrollIntoView({
                                            behavior: "smooth"
                                        })
                                    },
                                    className: "ce-btn-gold",
                                    type: "button",
                                    children: [(0, r.jsx)(w.A, {
                                        className: "w-4 h-4 sm:w-5 sm:h-5"
                                    }), "Join the Celebration"]
                                })
                            })]
                        })]
                    })]
                })
            }

            function L() {
                let e = (0, a.useRef)(null),
                    [n, t] = (0, a.useState)(!1);
                return (0, a.useEffect)(() => t(!0), []), (0, f.L)(() => {
                    n && c.Ay.utils.toArray(".ce-lovestory__eyebrow, .ce-lovestory__title, .ce-lovestory__rolls, .ce-lovestory__tagline, .ce-lovestory__divider, .ce-lovestory__body").forEach((n, t) => {
                        c.Ay.from(n, {
                            y: 32,
                            opacity: 0,
                            filter: "blur(6px)",
                            duration: 1,
                            delay: .1 * t,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: e.current,
                                start: "top 78%"
                            }
                        })
                    })
                }, {
                    scope: e,
                    dependencies: [n]
                }), (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-lovestory {\n    position: relative;\n    overflow: hidden;\n    padding: clamp(4rem, 10vw, 7rem) var(--ce-padding-x);\n    background: linear-gradient(180deg, var(--ce-cream) 0%, var(--ce-white) 55%, var(--ce-cream) 100%);\n  }\n\n  .ce-lovestory__inner {\n    position: relative;\n    z-index: 5;\n    max-width: 680px;\n    margin: 0 auto;\n    text-align: center;\n  }\n\n  .ce-lovestory__eyebrow {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    font-weight: 500;\n    letter-spacing: 0.28em;\n    text-transform: uppercase;\n    color: var(--ce-gold);\n    margin-bottom: 1rem;\n  }\n\n  .ce-lovestory__title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-5xl);\n    color: var(--ce-black);\n    line-height: 1.15;\n    margin-bottom: 1.75rem;\n  }\n\n  /* Roll-number motif — two badges with a heart between */\n  .ce-lovestory__rolls {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 1rem;\n    margin-bottom: 2rem;\n  }\n\n  .ce-lovestory__roll {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.4rem;\n  }\n\n  .ce-lovestory__roll-badge {\n    width: clamp(56px, 16vw, 68px);\n    height: clamp(56px, 16vw, 68px);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: var(--ce-white);\n    border: 1.5px solid rgba(181, 115, 126, 0.45);\n    box-shadow: var(--ce-shadow-gold);\n    font-family: var(--ce-font-serif);\n    font-weight: 700;\n    font-size: var(--ce-text-2xl);\n    color: var(--ce-gold-dark, #9c6b54);\n  }\n\n  .ce-lovestory__roll-label {\n    font-family: var(--ce-font-body);\n    font-size: 0.6rem;\n    letter-spacing: 0.12em;\n    text-transform: uppercase;\n    color: var(--ce-gray-light);\n  }\n\n  .ce-lovestory__roll-heart {\n    color: var(--ce-gold);\n    opacity: 0.85;\n    margin-bottom: 1.1rem;\n  }\n\n  .ce-lovestory__tagline {\n    font-family: var(--ce-font-display, 'Cormorant Garamond'), serif;\n    font-style: italic;\n    font-weight: 300;\n    font-size: var(--ce-text-xl);\n    color: var(--ce-gold-dark, #9c6b54);\n    margin-bottom: 1.75rem;\n  }\n\n  .ce-lovestory__divider {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1.75rem;\n  }\n\n  .ce-lovestory__divider img {\n    width: clamp(140px, 42vw, 220px);\n    height: auto;\n    object-fit: contain;\n    opacity: 0.9;\n  }\n\n  .ce-lovestory__body {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-base);\n    color: var(--ce-gray);\n    line-height: 1.85;\n  }\n\n  .ce-lovestory__body + .ce-lovestory__body {\n    margin-top: 1.25rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-lovestory__body { font-size: var(--ce-text-lg); }\n    .ce-lovestory__rolls { gap: 1.5rem; }\n  }\n\n  /* Soft ambient blur */\n  .ce-lovestory__blur {\n    position: absolute;\n    top: 10%;\n    left: 50%;\n    width: 26rem;\n    height: 26rem;\n    transform: translateX(-50%);\n    background: rgba(181, 115, 126, 0.05);\n    border-radius: 50%;\n    filter: blur(90px);\n    pointer-events: none;\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        id: "story",
                        ref: e,
                        className: "ce-lovestory",
                        "aria-label": "Our love story",
                        children: [(0, r.jsx)("div", {
                            className: "ce-lovestory__blur",
                            "aria-hidden": "true"
                        }), (0, r.jsxs)("div", {
                            className: "ce-lovestory__inner",
                            children: [(0, r.jsx)("p", {
                                className: "ce-lovestory__eyebrow",
                                children: "Our Story"
                            }), (0, r.jsxs)("h2", {
                                className: "ce-lovestory__title",
                                children: ["Two Roll Numbers,", (0, r.jsx)("br", {}), "One Beautiful Love Story"]
                            }), (0, r.jsxs)("div", {
                                className: "ce-lovestory__rolls",
                                "aria-hidden": "true",
                                children: [(0, r.jsxs)("div", {
                                    className: "ce-lovestory__roll",
                                    children: [(0, r.jsx)("span", {
                                        className: "ce-lovestory__roll-badge",
                                        children: "08"
                                    }), (0, r.jsx)("span", {
                                        className: "ce-lovestory__roll-label",
                                        children: "Roll No."
                                    })]
                                }), (0, r.jsx)(w.A, {
                                    className: "ce-lovestory__roll-heart w-6 h-6",
                                    fill: "currentColor"
                                }), (0, r.jsxs)("div", {
                                    className: "ce-lovestory__roll",
                                    children: [(0, r.jsx)("span", {
                                        className: "ce-lovestory__roll-badge",
                                        children: "09"
                                    }), (0, r.jsx)("span", {
                                        className: "ce-lovestory__roll-label",
                                        children: "Roll No."
                                    })]
                                })]
                            }), (0, r.jsx)("p", {
                                className: "ce-lovestory__tagline",
                                children: "From College Days to Wedding Vows"
                            }), (0, r.jsx)("div", {
                                className: "ce-lovestory__divider",
                                "aria-hidden": "true",
                                children: (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/floral-divider.png",
                                    alt: ""
                                })
                            }), (0, r.jsx)("p", {
                                className: "ce-lovestory__body",
                                children: "What started as Roll No.\xa08 and Roll No.\xa09 in a college classroom slowly turned into friendship — countless memories, endless conversations, and a love that only grew stronger with time. Through assignments, exams, celebrations, challenges, arguments, and ten wonderful years together, we found our forever in each other."
                            }), (0, r.jsx)("p", {
                                className: "ce-lovestory__body",
                                children: "And now, after a decade of love, laughter, and togetherness, we’re finally turning our college love story into a lifetime commitment."
                            })]
                        })]
                    })]
                })
            }

            function z() {
                var e, n, t, i, o, l, d;
                let p = (0, a.useRef)(null),
                    u = (0, s.d)(),
                    [m, h] = (0, a.useState)(!1);
                (0, a.useEffect)(() => h(!0), []);
                let {
                    coupleDetails: g,
                    brideFirst: _,
                    slug: v
                } = u, y = "shashank-nikitha-wedding-invitation" === v, x = (null == g ? void 0 : g.groomFirstName) || "Groom", b = (null == g ? void 0 : g.brideFirstName) || "Bride", j = (null == g || null == (n = g.groomPhoto) || null == (e = n.node) ? void 0 : e.sourceUrl) || "", w = (null == g || null == (i = g.bridePhoto) || null == (t = i.node) ? void 0 : t.sourceUrl) || "", N = (null == g ? void 0 : g.groomParentLabel) || "", k = (null == g ? void 0 : g.groomParents) || "", C = (null == g ? void 0 : g.brideParentLabel) || "", A = (null == g ? void 0 : g.brideParents) || "", S = _ || "joel-susan-wedding-invitation-bride" === v, T = ((null == (o = u.weddingDetails) ? void 0 : o.blessingText) || "").split("||");
                return null == (l = T[0]) || l.trim(), null == (d = T[1]) || d.trim(), (0, f.L)(() => {
                    m && (c.Ay.from(".ce-blessed__title", {
                        clipPath: "inset(100% 0% 0% 0%)",
                        y: 20,
                        duration: 1.1,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".ce-blessed__content",
                            start: "top 85%"
                        }
                    }), c.Ay.from(".ce-blessed__title", {
                        clipPath: "inset(100% 0% 0% 0%)",
                        y: 20,
                        duration: 1.1,
                        delay: .15,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".ce-blessed__content",
                            start: "top 85%"
                        }
                    }), c.Ay.from(".ce-blessed__subtitle", {
                        clipPath: "inset(100% 0% 0% 0%)",
                        opacity: 0,
                        duration: 1,
                        delay: .35,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: ".ce-blessed__content",
                            start: "top 85%"
                        }
                    }), c.Ay.utils.toArray(".ce-blessed__family").forEach((e, n) => {
                        c.Ay.from(e, {
                            x: 0 === n ? -60 : 60,
                            opacity: 0,
                            filter: "blur(8px)",
                            duration: 1.2,
                            delay: .15 * n,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: ".ce-blessed__families",
                                start: "top 85%"
                            }
                        })
                    }), c.Ay.from(".ce-blessed__verse", {
                        y: 25,
                        opacity: 0,
                        filter: "blur(10px)",
                        duration: 1.4,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: ".ce-blessed__verse",
                            start: "top 90%"
                        }
                    }))
                }, {
                    scope: p,
                    dependencies: [m]
                }), (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-blessed {\n    position: relative;\n    overflow: hidden;\n    padding: 0;\n    background: var(--ce-cream);\n  }\n\n  /* ── Top: Church illustration hero band ── */\n  .ce-blessed__church-band {\n    position: relative;\n    width: 100%;\n    display: flex;\n    justify-content: center;\n    padding: clamp(3rem, 8vw, 5rem) var(--ce-padding-x) 0;\n    background: linear-gradient(180deg, var(--ce-white) 0%, var(--ce-cream) 100%);\n  }\n\n  .ce-blessed__church-frame {\n    position: relative;\n    max-width: 420px;\n    width: 80%;\n  }\n\n  .ce-blessed__church-img {\n    width: 100%;\n    height: auto;\n    filter: drop-shadow(0 12px 40px rgba(181, 115, 126, 0.25));\n  }\n\n  /* Subtle gold glow behind church */\n  .ce-blessed__church-glow {\n    position: absolute;\n    inset: 10%;\n    background: radial-gradient(ellipse at center, rgba(181, 115, 126, 0.15) 0%, transparent 70%);\n    z-index: -1;\n    filter: blur(30px);\n  }\n\n\n  /* ── Content area: Families section ── */\n  .ce-blessed__content {\n    position: relative;\n    z-index: 5;\n    text-align: center;\n    padding: clamp(2rem, 5vw, 3rem) var(--ce-padding-x) clamp(2.5rem, 6vw, 4rem);\n    max-width: 800px;\n    margin: 0 auto;\n  }\n\n  /* Cross icon */\n  .ce-blessed__cross {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1.25rem;\n  }\n\n  .ce-blessed__cross img {\n    width: 56px;\n    height: 56px;\n    object-fit: contain;\n    filter: drop-shadow(0 4px 12px rgba(181, 115, 126, 0.4));\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__cross img { width: 68px; height: 68px; }\n  }\n\n  /* Section title */\n  .ce-blessed__title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-5xl);\n    color: var(--ce-black);\n    margin-bottom: 0.5rem;\n    line-height: 1.2;\n  }\n\n  /* Subtitle */\n  .ce-blessed__subtitle {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    font-weight: 400;\n    letter-spacing: 0.15em;\n    text-transform: uppercase;\n    color: var(--ce-gold);\n    margin-bottom: 0.75rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__subtitle { font-size: var(--ce-text-base); margin-bottom: 1rem; }\n  }\n\n  /* Divider row */\n  .ce-blessed__divider-row {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__divider-row { margin-bottom: 2rem; }\n  }\n\n  .ce-blessed__divider-line {\n    height: 1px;\n    width: 4rem;\n    background: linear-gradient(90deg, transparent, rgba(181, 115, 126, 0.5));\n  }\n\n  .ce-blessed__divider-line--right {\n    background: linear-gradient(90deg, rgba(181, 115, 126, 0.5), transparent);\n  }\n\n  .ce-blessed__divider-rings {\n    width: clamp(80px, 30vw, 140px);\n    height: auto;\n    object-fit: contain;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__divider-line { width: 5rem; }\n  }\n\n  /* Couple caricature */\n  .ce-blessed__caricature {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 2rem;\n  }\n\n  .ce-blessed__caricature-img {\n    width: clamp(180px, 50vw, 260px);\n    height: auto;\n    object-fit: contain;\n    filter: drop-shadow(0 8px 24px rgba(196, 104, 122, 0.15));\n  }\n\n  /* Families grid */\n  .ce-blessed__families {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 2.5rem;\n    margin-bottom: 3rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__families {\n      grid-template-columns: 1fr auto 1fr;\n      gap: 2rem;\n      align-items: center;\n    }\n  }\n\n  /* Family card */\n  .ce-blessed__family {\n    text-align: center;\n  }\n\n  /* Family portrait (client-specific) */\n  .ce-blessed__family-photo {\n    width: clamp(120px, 34vw, 160px);\n    height: clamp(120px, 34vw, 160px);\n    margin: 0 auto 1.25rem;\n    border-radius: 50%;\n    padding: 5px;\n    background: linear-gradient(135deg, var(--ce-gold) 0%, var(--ce-gold-dark) 100%);\n    box-shadow: var(--ce-shadow-gold);\n  }\n\n  .ce-blessed__family-photo img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    border-radius: 50%;\n    border: 3px solid var(--ce-white);\n    display: block;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__family-photo { width: 168px; height: 168px; }\n  }\n\n  .ce-blessed__family-label {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    font-weight: 500;\n    letter-spacing: 0.2em;\n    text-transform: uppercase;\n    color: var(--ce-gold);\n    margin-bottom: 0.75rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__family-label { font-size: var(--ce-text-sm); }\n  }\n\n  .ce-blessed__family-person {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-3xl);\n    color: var(--ce-black);\n    line-height: 1.3;\n    margin-bottom: 0.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__family-person { font-size: var(--ce-text-4xl); }\n  }\n\n  .ce-blessed__family-parents {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-gray);\n    line-height: 1.6;\n    font-style: italic;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__family-parents { font-size: var(--ce-text-base); }\n  }\n\n  /* Ampersand separator (desktop only) */\n  .ce-blessed__amp {\n    display: none;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__amp {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 3.5rem;\n      height: 3.5rem;\n      background: linear-gradient(135deg, var(--ce-gold) 0%, var(--ce-gold-dark) 100%);\n      border-radius: 50%;\n      flex-shrink: 0;\n      box-shadow: var(--ce-shadow-gold);\n    }\n\n    .ce-blessed__amp span {\n      font-family: var(--ce-font-script);\n      font-size: 1.75rem;\n      color: var(--ce-white);\n      line-height: 1;\n    }\n  }\n\n  /* Mobile ampersand (horizontal divider style) */\n  .ce-blessed__amp-mobile {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 1rem;\n    margin: -0.5rem 0;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__amp-mobile { display: none; }\n  }\n\n  .ce-blessed__amp-mobile-line {\n    height: 1px;\n    width: 3rem;\n    background: rgba(181, 115, 126, 0.3);\n  }\n\n  .ce-blessed__amp-mobile-circle {\n    width: 2.5rem;\n    height: 2.5rem;\n    background: linear-gradient(135deg, var(--ce-gold) 0%, var(--ce-gold-dark) 100%);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: var(--ce-shadow-gold);\n    flex-shrink: 0;\n  }\n\n  .ce-blessed__amp-mobile-circle span {\n    font-family: var(--ce-font-script);\n    font-size: 1.25rem;\n    color: var(--ce-white);\n    line-height: 1;\n  }\n\n  /* Verse at bottom */\n  .ce-blessed__verse {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-base);\n    color: var(--ce-gray);\n    max-width: 32rem;\n    margin: 0 auto;\n    line-height: 1.7;\n    font-style: italic;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__verse { font-size: var(--ce-text-lg); }\n  }\n\n  .ce-blessed__verse-ref {\n    display: block;\n    color: var(--ce-gold);\n    margin-top: 0.5rem;\n    font-size: var(--ce-text-sm);\n    font-style: normal;\n    font-weight: 500;\n  }\n\n  /* Background decoration — subtle wreath */\n  .ce-blessed__bg-wreath {\n    position: absolute;\n    bottom: -5rem;\n    right: -5rem;\n    width: 20rem;\n    height: 20rem;\n    opacity: 0.06;\n    pointer-events: none;\n    animation: ce-spin-slow 90s linear infinite reverse;\n  }\n\n  @media (min-width: 640px) {\n    .ce-blessed__bg-wreath { width: 28rem; height: 28rem; bottom: -8rem; right: -8rem; }\n  }\n\n  .ce-blessed__bg-wreath img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        id: "blessed-union",
                        ref: p,
                        className: "ce-blessed",
                        "aria-label": "Blessed union",
                        children: [(0, r.jsx)("div", {
                            className: "ce-blessed__bg-wreath",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("img", {
                                src: "/assets/christian-elegance/floral-corner.png",
                                alt: ""
                            })
                        }), (0, r.jsxs)("div", {
                            className: "ce-blessed__content",
                            children: [(0, r.jsx)("h2", {
                                className: "ce-blessed__title",
                                children: "Blessed Union"
                            }), (0, r.jsxs)("div", {
                                className: "ce-blessed__subtitle",
                                children: [(0, r.jsx)("p", {
                                    children: "“Marriage is honorable in all.” — Hebrews 13:4"
                                }), !y && (0, r.jsx)("p", {
                                    children: "“Submit to one another out of reverence for Christ.” — Ephesians 5:21"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "ce-blessed__divider-row",
                                children: [(0, r.jsx)("div", {
                                    className: "ce-blessed__divider-line"
                                }), (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/floral-divider.png",
                                    alt: "",
                                    className: "ce-blessed__divider-rings"
                                }), (0, r.jsx)("div", {
                                    className: "ce-blessed__divider-line ce-blessed__divider-line--right"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "ce-blessed__families",
                                children: [(0, r.jsxs)("div", {
                                    className: "ce-blessed__family",
                                    children: [y && j && (0, r.jsx)("div", {
                                        className: "ce-blessed__family-photo",
                                        children: (0, r.jsx)("img", {
                                            src: j,
                                            alt: x
                                        })
                                    }), (0, r.jsx)("p", {
                                        className: "ce-blessed__family-label",
                                        children: S ? "The Bride" : "The Groom"
                                    }), (0, r.jsx)("h3", {
                                        className: "ce-blessed__family-person",
                                        children: x
                                    }), k && (0, r.jsxs)("p", {
                                        className: "ce-blessed__family-parents",
                                        children: [N, " ", k]
                                    })]
                                }), (0, r.jsxs)("div", {
                                    className: "ce-blessed__amp-mobile",
                                    "aria-hidden": "true",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-blessed__amp-mobile-line"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-blessed__amp-mobile-circle",
                                        children: (0, r.jsx)("span", {
                                            children: "&"
                                        })
                                    }), (0, r.jsx)("div", {
                                        className: "ce-blessed__amp-mobile-line"
                                    })]
                                }), (0, r.jsx)("div", {
                                    className: "ce-blessed__amp",
                                    "aria-hidden": "true",
                                    children: (0, r.jsx)("span", {
                                        children: "&"
                                    })
                                }), (0, r.jsxs)("div", {
                                    className: "ce-blessed__family",
                                    children: [y && w && (0, r.jsx)("div", {
                                        className: "ce-blessed__family-photo",
                                        children: (0, r.jsx)("img", {
                                            src: w,
                                            alt: b
                                        })
                                    }), (0, r.jsx)("p", {
                                        className: "ce-blessed__family-label",
                                        children: S ? "The Groom" : "The Bride"
                                    }), (0, r.jsx)("h3", {
                                        className: "ce-blessed__family-person",
                                        children: b
                                    }), A && (0, r.jsxs)("p", {
                                        className: "ce-blessed__family-parents",
                                        children: [C, " ", A]
                                    })]
                                })]
                            })]
                        })]
                    })]
                })
            }
            c.Ay.registerPlugin(), c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            var M = t(48716),
                D = t(41896),
                E = t(43586),
                P = t(26983),
                W = t(21873);
            c.Ay.registerPlugin(d.u);
            let R = {
                madhurumveppu: "/assets/christian-elegance/event-madhurumveppu.jpg",
                wedding: "/assets/christian-elegance/event-wedding.jpg",
                reception: "/assets/christian-elegance/event-reception.jpg"
            };

            function F() {
                var e, n, t;
                let i = (0, a.useRef)(null),
                    o = (0, s.d)(),
                    [l, p] = (0, a.useState)(!1);
                (0, a.useEffect)(() => p(!0), []);
                let u = ((null == (e = o.weddingDetails) ? void 0 : e.blessingText) || "").split("||");
                null == (n = u[0]) || n.trim(), null == (t = u[1]) || t.trim();
                let m = [],
                    h = o.events;
                if (h)
                    for (let e = 1; e <= 8; e++) {
                        let n = "event".concat(e);
                        h["".concat(n, "Enabled")] && m.push({
                            name: h["".concat(n, "Name")],
                            date: h["".concat(n, "Date")],
                            time: h["".concat(n, "Time")],
                            venue: h["".concat(n, "Venue")],
                            mapLink: h["".concat(n, "MapLink")],
                            type: h["".concat(n, "Type")] || ["other"],
                            dressCode: h["".concat(n, "DressCode")] || !1,
                            dressCodeText: h["".concat(n, "DressCodeText")] || ""
                        })
                    }
                return ((0, f.L)(() => {
                    l && (c.Ay.from(".ce-details__header", {
                        clipPath: "inset(100% 0% 0% 0%)",
                        filter: "blur(10px)",
                        opacity: 0,
                        duration: 1.4,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".ce-details__header",
                            start: "top 85%",
                            once: !0
                        }
                    }), c.Ay.from(".ce-details__dots", {
                        scale: 1.08,
                        opacity: 0,
                        duration: 2.4,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".ce-details__header",
                            start: "top 85%",
                            once: !0
                        }
                    }), d.u.batch(".ce-event-card", {
                        onEnter: e => {
                            c.Ay.fromTo(e, {
                                y: 48,
                                rotateX: 10,
                                opacity: 0,
                                transformOrigin: "center top"
                            }, {
                                y: 0,
                                rotateX: 0,
                                opacity: 1,
                                duration: 1,
                                stagger: .16,
                                ease: "expo.out",
                                clearProps: "rotateX,transformOrigin"
                            })
                        },
                        start: "top 88%",
                        once: !0
                    }), c.Ay.utils.toArray(".ce-event-card__image").forEach(e => {
                        c.Ay.to(e, {
                            y: -18,
                            ease: "none",
                            scrollTrigger: {
                                trigger: e.closest(".ce-event-card"),
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1.8
                            }
                        })
                    }), c.Ay.utils.toArray(".ce-event-card__icon-badge").forEach((e, n) => {
                        c.Ay.from(e, {
                            scale: 0,
                            opacity: 0,
                            duration: .45,
                            ease: "back.out(2.2)",
                            delay: .16 * n + .35,
                            scrollTrigger: {
                                trigger: e.closest(".ce-event-card"),
                                start: "top 88%",
                                once: !0
                            }
                        })
                    }), c.Ay.utils.toArray(".ce-event-card__shimmer").forEach((e, n) => {
                        c.Ay.to(e, {
                            x: "210%",
                            duration: .75,
                            ease: "power2.in",
                            delay: .16 * n + .25,
                            scrollTrigger: {
                                trigger: e.closest(".ce-event-card"),
                                start: "top 88%",
                                once: !0
                            }
                        })
                    }))
                }, {
                    scope: i,
                    dependencies: [l]
                }), 0 === m.length) ? null : (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-details {\n    position: relative;\n    overflow: hidden;\n    padding: clamp(3rem, 8vw, 5rem) var(--ce-padding-x);\n    background: linear-gradient(\n      180deg,\n      #fdf6f3 0%,\n      #f9eeea 30%,\n      #f5e6e0 60%,\n      #fdf6f3 100%\n    );\n    color: var(--ce-black);\n  }\n\n  /* Subtle texture overlay */\n  .ce-details__dots {\n    position: absolute;\n    inset: 0;\n    opacity: 0.04;\n    pointer-events: none;\n    background-image: radial-gradient(\n      circle at 2px 2px,\n      rgba(181, 115, 126, 0.3) 1px,\n      transparent 0\n    );\n    background-size: 40px 40px;\n  }\n\n  /* Header */\n  .ce-details__header {\n    text-align: center;\n    margin-bottom: 3rem;\n    position: relative;\n    z-index: 5;\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__header { margin-bottom: 4rem; }\n  }\n\n  .ce-details__header-cross {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1rem;\n  }\n\n  .ce-details__header-cross img {\n    width: 55px;\n    height: 55px;\n    object-fit: contain;\n  }\n\n  .ce-details__title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-5xl);\n    color: var(--ce-black);\n    margin-bottom: 1rem;\n    line-height: 1.2;\n  }\n\n  .ce-details__divider-row {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.75rem;\n    margin: 1rem 0;\n  }\n\n  .ce-details__divider-line {\n    height: 1px;\n    width: 3rem;\n    background-color: rgba(181, 115, 126, 0.6);\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__divider-line { width: 4rem; }\n  }\n\n  .ce-details__rings {\n    width: 2rem;\n    height: 2rem;\n    object-fit: contain;\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__rings { width: 2.5rem; height: 2.5rem; }\n  }\n\n  .ce-details__verse {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-base);\n    color: rgba(21, 21, 21, 0.6);\n    max-width: 36rem;\n    margin: 0 auto;\n    padding: 0 1rem;\n    line-height: 1.7;\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__verse { font-size: var(--ce-text-lg); }\n  }\n\n  .ce-details__verse-ref {\n    display: block;\n    color: var(--ce-gold);\n    margin-top: 0.5rem;\n    font-size: var(--ce-text-sm);\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__verse-ref { font-size: var(--ce-text-base); }\n  }\n\n  /* Event cards grid */\n  .ce-details__grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 1.5rem;\n    position: relative;\n    z-index: 5;\n    max-width: 1100px;\n    margin: 0 auto;\n  }\n\n  @media (min-width: 640px) {\n    .ce-details__grid {\n      grid-template-columns: repeat(2, 1fr);\n      gap: 2rem;\n    }\n  }\n\n  @media (min-width: 1024px) {\n    .ce-details__grid {\n      grid-template-columns: repeat(3, 1fr);\n    }\n  }\n\n  /* Event card */\n  .ce-event-card {\n    background: var(--ce-white);\n    border-radius: var(--ce-radius-xl);\n    overflow: hidden;\n    box-shadow: 0 4px 24px rgba(181, 115, 126, 0.12);\n    border: 1px solid rgba(181, 115, 126, 0.08);\n    transition: box-shadow 500ms var(--ce-ease), transform 500ms var(--ce-ease);\n    will-change: transform;\n  }\n\n  .ce-event-card:hover {\n    transform: translateY(-4px);\n    box-shadow: 0 8px 32px rgba(181, 115, 126, 0.18);\n  }\n\n  .ce-event-card__image-wrap {\n    position: relative;\n    height: 11rem;\n    overflow: hidden;\n  }\n\n  /* Gold shimmer that sweeps left→right over the card image on enter */\n  .ce-event-card__shimmer {\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(\n      105deg,\n      transparent 0%,\n      rgba(212, 175, 55, 0.12) 40%,\n      rgba(255, 255, 255, 0.22) 50%,\n      rgba(212, 175, 55, 0.12) 60%,\n      transparent 100%\n    );\n    transform: translateX(-110%);\n    pointer-events: none;\n    z-index: 3;\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__image-wrap { height: 14rem; }\n  }\n\n  .ce-event-card__image {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    transition: transform 700ms var(--ce-ease);\n  }\n\n  .ce-event-card:hover .ce-event-card__image {\n    transform: scale(1.05);\n  }\n\n  .ce-event-card__image-overlay {\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.6) 100%);\n  }\n\n  .ce-event-card__image-info {\n    position: absolute;\n    bottom: 0.75rem;\n    left: 0.75rem;\n    right: 0.75rem;\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    color: var(--ce-white);\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__image-info { bottom: 1rem; left: 1rem; right: 1rem; }\n  }\n\n  .ce-event-card__icon-badge {\n    width: 2rem;\n    height: 2rem;\n    background: var(--ce-gold);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-shrink: 0;\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__icon-badge { width: 2.5rem; height: 2.5rem; }\n  }\n\n  .ce-event-card__name {\n    font-family: var(--ce-font-body);\n    font-weight: 500;\n    font-size: var(--ce-text-base);\n    color: var(--ce-white);\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__name { font-size: var(--ce-text-lg); }\n  }\n\n  .ce-event-card__body {\n    padding: 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__body { padding: 1.5rem; }\n  }\n\n  .ce-event-card__meta {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    margin-bottom: 0.75rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__meta { gap: 0.75rem; margin-bottom: 1rem; }\n  }\n\n  .ce-event-card__meta-row {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-size: var(--ce-text-sm);\n    color: var(--ce-gray);\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__meta-row { gap: 0.75rem; }\n  }\n\n  .ce-event-card__desc {\n    font-size: var(--ce-text-xs);\n    color: var(--ce-gray-light);\n    line-height: 1.6;\n  }\n\n  @media (min-width: 640px) {\n    .ce-event-card__desc { font-size: var(--ce-text-sm); }\n  }\n\n  .ce-event-card__map-link {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.25rem;\n    margin-top: 0.75rem;\n    font-size: var(--ce-text-xs);\n    font-weight: 500;\n    color: var(--ce-gold);\n    text-decoration: none;\n    letter-spacing: 0.05em;\n    transition: color 200ms var(--ce-ease);\n  }\n\n  .ce-event-card__map-link:hover {\n    color: var(--ce-gold-dark);\n  }\n\n  /* Dress code — inline with colon separator, aligned on one line */\n  .ce-event-card__dress-code {\n    display: flex;\n    align-items: baseline;\n    gap: 0;\n    margin-top: 0.75rem;\n    padding: 0.5rem 0.75rem;\n    background: linear-gradient(135deg, rgba(181, 115, 126, 0.08) 0%, rgba(181, 115, 126, 0.04) 100%);\n    border: 1px solid rgba(181, 115, 126, 0.15);\n    border-radius: 8px;\n  }\n\n  .ce-event-card__dress-code-label {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    font-weight: 600;\n    text-transform: uppercase;\n    letter-spacing: 0.08em;\n    color: var(--ce-gold);\n    white-space: nowrap;\n  }\n\n  .ce-event-card__dress-code-sep {\n    margin: 0 0.4rem;\n    color: var(--ce-gold);\n    font-weight: 400;\n  }\n\n  .ce-event-card__dress-code-value {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    color: var(--ce-black);\n    font-weight: 500;\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        id: "details",
                        ref: i,
                        className: "ce-details",
                        "aria-label": "Wedding details",
                        children: [(0, r.jsx)("div", {
                            className: "ce-details__dots",
                            "aria-hidden": "true"
                        }), (0, r.jsxs)("div", {
                            className: "ce-container",
                            children: [(0, r.jsxs)("div", {
                                className: "ce-details__header",
                                children: [(0, r.jsx)("h2", {
                                    className: "ce-details__title",
                                    children: "Celebration Timeline"
                                }), (0, r.jsxs)("div", {
                                    className: "ce-details__divider-row",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-details__divider-line"
                                    }), (0, r.jsx)("img", {
                                        src: "/assets/christian-elegance/floral-divider.png",
                                        alt: "",
                                        className: "ce-details__rings"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-details__divider-line"
                                    })]
                                }), (0, r.jsxs)("p", {
                                    className: "ce-details__verse",
                                    children: ["“Two are better than one.”", (0, r.jsx)("span", {
                                        className: "ce-details__verse-ref",
                                        children: "— Ecclesiastes 4:9"
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "ce-details__grid",
                                children: m.map((e, n) => {
                                    let t = function(e, n) {
                                            let t = (n || "").toLowerCase();
                                            return e.includes("wedding") || t.includes("ceremony") || t.includes("matrimony") || t.includes("church") ? M.A : e.includes("reception") || t.includes("reception") || t.includes("dinner") || t.includes("lunch") ? D.A : (e.includes("madhurumveppu") || t.includes("madhurumveppu") || t.includes("madhuramveppu"), E.A)
                                        }(e.type, e.name),
                                        a = function(e, n) {
                                            let t = (e[0] || "").toLowerCase();
                                            if (R[t]) return R[t];
                                            let r = (n || "").toLowerCase();
                                            return r.includes("madhurumveppu") || r.includes("madhuramveppu") ? R.madhurumveppu : r.includes("wedding") || r.includes("ceremony") || r.includes("church") ? R.wedding : r.includes("reception") || r.includes("dinner") ? R.reception : "/assets/christian-elegance/event-fallback.png"
                                        }(e.type, e.name);
                                    return (0, r.jsxs)("div", {
                                        className: "ce-event-card",
                                        children: [(0, r.jsxs)("div", {
                                            className: "ce-event-card__image-wrap",
                                            children: [(0, r.jsx)("img", {
                                                src: a,
                                                alt: e.name || "",
                                                className: "ce-event-card__image"
                                            }), (0, r.jsx)("div", {
                                                className: "ce-event-card__image-overlay"
                                            }), (0, r.jsx)("div", {
                                                className: "ce-event-card__shimmer",
                                                "aria-hidden": "true"
                                            }), (0, r.jsxs)("div", {
                                                className: "ce-event-card__image-info",
                                                children: [(0, r.jsx)("div", {
                                                    className: "ce-event-card__icon-badge",
                                                    children: (0, r.jsx)(t, {
                                                        className: "w-4 h-4 sm:w-5 sm:h-5 text-white"
                                                    })
                                                }), (0, r.jsx)("span", {
                                                    className: "ce-event-card__name",
                                                    children: e.name || ""
                                                })]
                                            })]
                                        }), (0, r.jsxs)("div", {
                                            className: "ce-event-card__body",
                                            children: [(0, r.jsxs)("div", {
                                                className: "ce-event-card__meta",
                                                children: [e.time && (0, r.jsxs)("div", {
                                                    className: "ce-event-card__meta-row",
                                                    children: [(0, r.jsx)(P.A, {
                                                        className: "w-3 h-3 sm:w-4 sm:h-4",
                                                        style: {
                                                            color: "var(--ce-gold)"
                                                        }
                                                    }), (0, r.jsx)("span", {
                                                        children: e.time
                                                    })]
                                                }), e.venue && (0, r.jsxs)("div", {
                                                    className: "ce-event-card__meta-row",
                                                    children: [(0, r.jsx)(W.A, {
                                                        className: "w-3 h-3 sm:w-4 sm:h-4",
                                                        style: {
                                                            color: "var(--ce-gold)"
                                                        }
                                                    }), (0, r.jsx)("span", {
                                                        children: e.venue
                                                    })]
                                                })]
                                            }), e.date && (0, r.jsx)("p", {
                                                className: "ce-event-card__desc",
                                                children: e.date
                                            }), e.mapLink && (0, r.jsx)("a", {
                                                href: e.mapLink,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "ce-event-card__map-link",
                                                children: "View Map →"
                                            }), e.dressCode && e.dressCodeText && (0, r.jsxs)("div", {
                                                className: "ce-event-card__dress-code",
                                                children: [(0, r.jsx)("span", {
                                                    className: "ce-event-card__dress-code-label",
                                                    children: "Dress Code"
                                                }), (0, r.jsx)("span", {
                                                    className: "ce-event-card__dress-code-sep",
                                                    children: ":"
                                                }), (0, r.jsx)("span", {
                                                    className: "ce-event-card__dress-code-value",
                                                    children: e.dressCodeText
                                                })]
                                            })]
                                        })]
                                    }, n)
                                })
                            })]
                        })]
                    })]
                })
            }
            var I = t(80547),
                G = t(79316);
            t(89159), c.Ay.registerPlugin(d.u);
            let B = [{
                src: "/assets/christian-elegance/gallery-1-illustration.jpg",
                alt: "Couple Portrait"
            }, {
                src: "/assets/christian-elegance/gallery-2-illustration.jpg",
                alt: "Beautiful Bride"
            }, {
                src: "/assets/christian-elegance/gallery-3-illustration.jpg",
                alt: "Handsome Groom"
            }, {
                src: "/assets/christian-elegance/gallery-4-illustration.jpg",
                alt: "Wedding Ceremony"
            }, {
                src: "/assets/christian-elegance/gallery-5-illustration.jpg",
                alt: "First Dance"
            }, {
                src: "/assets/christian-elegance/gallery-6-illustration.jpg",
                alt: "Wedding Rings"
            }];

            function V() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    [t, i] = (0, a.useState)(!1),
                    [o, l] = (0, a.useState)(-1);
                (0, a.useEffect)(() => i(!0), []);
                let p = [],
                    u = n.gallery;
                if (u)
                    for (let e = 1; e <= 10; e++) {
                        var m;
                        let n = u["galleryPhoto".concat(e)];
                        (null == n || null == (m = n.node) ? void 0 : m.sourceUrl) && p.push({
                            src: n.node.sourceUrl,
                            alt: "Gallery photo ".concat(e)
                        })
                    }
                let h = p.length > 0 ? p : B;
                (0, f.L)(() => {
                    t && (c.Ay.from(".ce-gallery__header", {
                        opacity: 0,
                        y: 30,
                        duration: 1.2,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: ".ce-gallery__header",
                            start: "top 85%",
                            once: !0
                        }
                    }), d.u.batch(".ce-gallery__item", {
                        onEnter: e => {
                            c.Ay.fromTo(e, {
                                opacity: 0,
                                y: 28,
                                scale: .97
                            }, {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                duration: .85,
                                stagger: .08,
                                ease: "expo.out"
                            })
                        },
                        start: "top 92%",
                        once: !0
                    }))
                }, {
                    scope: e,
                    dependencies: [t]
                });
                let g = (0, a.useCallback)(e => l(e), []);
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-gallery {\n    position: relative;\n    overflow: hidden;\n    padding: clamp(4rem, 10vw, 7rem) var(--ce-padding-x);\n    background: linear-gradient(180deg, #fdfaf8 0%, #f6ede8 55%, #fdfaf8 100%);\n  }\n\n  .ce-gallery::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n    background-image: radial-gradient(circle, rgba(201,168,76,0.05) 1px, transparent 0);\n    background-size: 26px 26px;\n    pointer-events: none;\n  }\n\n  /* Header */\n  .ce-gallery__header {\n    text-align: center;\n    margin-bottom: clamp(2rem, 6vw, 3.5rem);\n    position: relative;\n    z-index: 5;\n  }\n\n  .ce-gallery__eyebrow {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.5rem;\n    background: rgba(201, 168, 76, 0.08);\n    border: 1px solid rgba(201, 168, 76, 0.22);\n    border-radius: 100px;\n    padding: 0.3rem 0.9rem;\n    margin-bottom: 1rem;\n  }\n\n  .ce-gallery__eyebrow span {\n    font-family: var(--ce-font-body);\n    font-size: 0.6rem;\n    font-weight: 700;\n    text-transform: uppercase;\n    letter-spacing: 0.14em;\n    color: var(--ce-gold);\n  }\n\n  .ce-gallery__eyebrow-dot {\n    width: 3px;\n    height: 3px;\n    border-radius: 50%;\n    background: var(--ce-gold);\n    opacity: 0.7;\n  }\n\n  .ce-gallery__title {\n    font-family: var(--ce-font-script);\n    font-size: clamp(3rem, 10vw, 4.8rem);\n    color: var(--ce-black);\n    line-height: 1.1;\n    margin-bottom: 0.5rem;\n  }\n\n  .ce-gallery__subtitle {\n    font-family: var(--ce-font-serif);\n    font-style: italic;\n    font-size: clamp(0.8rem, 2.2vw, 0.95rem);\n    color: rgba(21, 21, 21, 0.4);\n    letter-spacing: 0.05em;\n  }\n\n  .ce-gallery__divider {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.75rem;\n    margin: 1.2rem auto 0;\n    max-width: 14rem;\n  }\n\n  .ce-gallery__divider-line {\n    flex: 1;\n    height: 1px;\n    background: linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent);\n  }\n\n  .ce-gallery__divider-diamond {\n    width: 5px;\n    height: 5px;\n    background: rgba(201,168,76,0.6);\n    transform: rotate(45deg);\n    flex-shrink: 0;\n  }\n\n  /* ═══════════════════════════════════════════════\n   *  CSS COLUMNS MASONRY\n   *  Each photo renders at its natural aspect ratio.\n   *  height: auto on every img = zero cropping ever.\n   * ═══════════════════════════════════════════════ */\n  .ce-gallery__grid {\n    columns: 2;\n    column-gap: 8px;\n    position: relative;\n    z-index: 5;\n    max-width: 900px;\n    margin: 0 auto;\n  }\n\n  @media (min-width: 560px) {\n    .ce-gallery__grid { column-gap: 12px; }\n  }\n\n  @media (min-width: 768px) {\n    .ce-gallery__grid {\n      columns: 3;\n      column-gap: 14px;\n      max-width: 1100px;\n    }\n  }\n\n  /* Photo item */\n  .ce-gallery__item {\n    break-inside: avoid;\n    margin-bottom: 8px;\n    position: relative;\n    border-radius: 12px;\n    overflow: hidden;\n    cursor: pointer;\n    display: block;\n  }\n\n  @media (min-width: 560px) {\n    .ce-gallery__item { margin-bottom: 12px; border-radius: 14px; }\n  }\n\n  @media (min-width: 768px) {\n    .ce-gallery__item { margin-bottom: 14px; border-radius: 16px; }\n  }\n\n  /* THE KEY RULE: height auto = natural ratio = no cropping */\n  .ce-gallery__item img {\n    width: 100%;\n    height: auto;\n    display: block;\n    transition: transform 600ms cubic-bezier(0.23, 1, 0.32, 1);\n  }\n\n  .ce-gallery__item:hover img {\n    transform: scale(1.04);\n  }\n\n  /* Overlay on hover */\n  .ce-gallery__item-overlay {\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(\n      160deg,\n      rgba(0,0,0,0) 40%,\n      rgba(0,0,0,0.35) 100%\n    );\n    opacity: 0;\n    transition: opacity 350ms ease;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n\n  .ce-gallery__item:hover .ce-gallery__item-overlay {\n    opacity: 1;\n  }\n\n  .ce-gallery__item-expand {\n    width: 2.2rem;\n    height: 2.2rem;\n    border-radius: 50%;\n    background: rgba(255,255,255,0.18);\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);\n    border: 1px solid rgba(255,255,255,0.3);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transform: scale(0.5);\n    opacity: 0;\n    transition:\n      transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1),\n      opacity 280ms ease;\n  }\n\n  .ce-gallery__item:hover .ce-gallery__item-expand {\n    transform: scale(1);\n    opacity: 1;\n  }\n\n  /* Lightbox */\n  .yarl__root {\n    --yarl__color_backdrop: rgba(12, 8, 6, 0.95);\n    --yarl__color_button: rgba(201,168,76,0.8);\n    --yarl__color_button_active: rgba(201,168,76,1);\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        id: "gallery",
                        ref: e,
                        className: "ce-gallery",
                        "aria-label": "Photo gallery",
                        children: [(0, r.jsxs)("div", {
                            className: "ce-container",
                            children: [(0, r.jsxs)("div", {
                                className: "ce-gallery__header",
                                children: [(0, r.jsxs)("div", {
                                    className: "ce-gallery__eyebrow",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-gallery__eyebrow-dot"
                                    }), (0, r.jsx)("span", {
                                        children: "Our Story in Frames"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-gallery__eyebrow-dot"
                                    })]
                                }), (0, r.jsx)("h2", {
                                    className: "ce-gallery__title",
                                    children: "Our Gallery"
                                }), (0, r.jsx)("p", {
                                    className: "ce-gallery__subtitle",
                                    children: "Cherished moments along the way"
                                }), (0, r.jsxs)("div", {
                                    className: "ce-gallery__divider",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-gallery__divider-line"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-gallery__divider-diamond"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-gallery__divider-line"
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "ce-gallery__grid",
                                children: h.map((e, n) => (0, r.jsxs)("div", {
                                    className: "ce-gallery__item",
                                    onClick: () => g(n),
                                    role: "button",
                                    tabIndex: 0,
                                    onKeyDown: e => "Enter" === e.key && g(n),
                                    "aria-label": "View ".concat(e.alt),
                                    children: [(0, r.jsx)("img", {
                                        src: e.src,
                                        alt: e.alt,
                                        loading: n < 4 ? "eager" : "lazy",
                                        decoding: "async"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-gallery__item-overlay",
                                        children: (0, r.jsx)("div", {
                                            className: "ce-gallery__item-expand",
                                            "aria-hidden": "true",
                                            children: (0, r.jsx)(I.A, {
                                                size: 12,
                                                color: "white",
                                                strokeWidth: 2
                                            })
                                        })
                                    })]
                                }, n))
                            })]
                        }), (0, r.jsx)(G.Ay, {
                            open: o >= 0,
                            close: () => l(-1),
                            index: o,
                            slides: h.map(e => ({
                                src: e.src
                            }))
                        })]
                    })]
                })
            }
            var q = t(61817),
                U = t(18085),
                O = t(5917);

            function Y() {
                var e, n, i;
                let o = (0, a.useRef)(null),
                    l = (0, s.d)(),
                    d = function(e) {
                        if (!e) return null;
                        let n = e.match(/(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
                        return (null == n ? void 0 : n[1]) || null
                    }(null == (e = l.videoSection) ? void 0 : e.videoUrl),
                    [p, u] = (0, a.useState)(!1),
                    [m, h] = (0, a.useState)(!1),
                    [g, _] = (0, a.useState)(!1),
                    [v, y] = (0, a.useState)(""),
                    [x, b] = (0, a.useState)(""),
                    [j, w] = (0, a.useState)([]),
                    [N, k] = (0, a.useState)({
                        name: "",
                        email: "",
                        adults: "1",
                        kids: "0",
                        message: ""
                    }),
                    C = (i = l.events) ? Array.from({
                        length: 8
                    }, (e, n) => n + 1).filter(e => i["event".concat(e, "Enabled")]).map(e => ({
                        id: "event".concat(e),
                        name: i["event".concat(e, "Name")] || "",
                        date: i["event".concat(e, "Date")] || "",
                        time: i["event".concat(e, "Time")] || ""
                    })).filter(e => e.name.trim()) : [],
                    A = "yes" === x && C.length > 1;
                (0, a.useEffect)(() => u(!0), []), (0, f.L)(() => {
                    p && (c.Ay.from(".ce-rsvp__illustration", {
                        scale: 1.06,
                        opacity: 0,
                        filter: "blur(6px)",
                        duration: 1.4,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 75%"
                        }
                    }), c.Ay.utils.toArray(".ce-rsvp__form-title, .ce-rsvp__divider-row, .ce-rsvp__subtitle, .ce-rsvp__field, .ce-rsvp__submit").forEach((e, n) => {
                        c.Ay.from(e, {
                            y: 40,
                            opacity: 0,
                            filter: "blur(6px)",
                            duration: 1,
                            delay: .15 + .1 * n,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: o.current,
                                start: "top 75%"
                            }
                        })
                    }))
                }, {
                    scope: o,
                    dependencies: [p]
                });
                let S = async e => {
                        var n;
                        if (e.preventDefault(), !(null == (n = l.rsvpSettings) ? void 0 : n.rsvpEmail)) return;
                        _(!0), y("");
                        let r = await (0, q.A)({
                            rsvpEmail: l.rsvpSettings.rsvpEmail,
                            rsvpSubject: l.rsvpSettings.rsvpSubject || "Wedding RSVP",
                            invitationSlug: l.slug,
                            formData: {
                                name: N.name,
                                attending: "yes" === x,
                                email: N.email,
                                adults: N.adults,
                                kids: N.kids,
                                events: A ? j.map(e => {
                                    var n, t;
                                    return null != (t = null == (n = C.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                                }) : void 0,
                                message: N.message || void 0
                            }
                        });
                        if (_(!1), !r.success) return void y(r.error || "Something went wrong. Please try again.");
                        h(!0), c.Ay.fromTo(".ce-rsvp__success", {
                            scale: .9,
                            opacity: 0
                        }, {
                            scale: 1,
                            opacity: 1,
                            duration: .6,
                            ease: "back.out(1.5)"
                        }), Promise.resolve().then(t.bind(t, 71708)).then(e => {
                            e.default({
                                particleCount: 100,
                                spread: 70,
                                origin: {
                                    y: .6
                                },
                                colors: ["#B5737E", "#D4A373", "#FEFAE0", "#F5E6E0", "#C9A84C"]
                            })
                        })
                    },
                    T = (e, n) => {
                        k(t => ({ ...t,
                            [e]: n
                        }))
                    };
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-rsvp {\n    position: relative;\n    overflow: hidden;\n    padding: clamp(4rem, 10vw, 7rem) var(--ce-padding-x);\n    background: linear-gradient(180deg, #f5e6e0 0%, #fdf6f3 40%, #f9eeea 100%);\n    color: var(--ce-black);\n  }\n\n  /* Church deco */\n  .ce-rsvp__church-deco {\n    position: absolute;\n    top: 2.5rem;\n    left: 1.25rem;\n    width: 6rem;\n    opacity: 0.15;\n    pointer-events: none;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__church-deco { left: 2.5rem; width: 9rem; }\n  }\n\n  .ce-rsvp__church-deco img { width: 100%; height: auto; }\n\n  /* Cross deco */\n  .ce-rsvp__cross-deco {\n    position: absolute;\n    bottom: 5rem;\n    right: 2.5rem;\n    opacity: 0.15;\n    pointer-events: none;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__cross-deco { right: 5rem; }\n  }\n\n  /* Layout: 2-col on desktop */\n  .ce-rsvp__layout {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 2.5rem;\n    align-items: center;\n    max-width: 1100px;\n    margin: 0 auto;\n    position: relative;\n    z-index: 5;\n  }\n\n  @media (min-width: 768px) {\n    .ce-rsvp__layout { grid-template-columns: 1fr 1fr; gap: 3rem; }\n  }\n\n  /* Illustration side */\n  .ce-rsvp__illustration { position: relative; }\n\n  .ce-rsvp__illustration-img {\n    width: 100%;\n    height: 20rem;\n    object-fit: cover;\n    object-position: center bottom;\n    border-radius: var(--ce-radius-xl);\n    box-shadow: var(--ce-shadow-gold-lg);\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__illustration-img { height: 31rem; }\n  }\n\n  /* Form side */\n  .ce-rsvp__form-wrap {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n  }\n\n  .ce-rsvp__form-cross {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1rem;\n  }\n\n  .ce-rsvp__form-cross img {\n    width: 50px;\n    height: 50px;\n    object-fit: contain;\n    filter: brightness(1.5);\n  }\n\n  .ce-rsvp__form-title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-5xl);\n    color: var(--ce-black);\n    margin-bottom: 1rem;\n    text-align: center;\n    line-height: 1.2;\n  }\n\n  .ce-rsvp__divider-row {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.75rem;\n    margin: 0.75rem 0 1.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__divider-row { margin: 1rem 0 2rem; }\n  }\n\n  .ce-rsvp__divider-line {\n    height: 1px;\n    width: 3rem;\n    background-color: rgba(181, 115, 126, 0.6);\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__divider-line { width: 4rem; }\n  }\n\n  .ce-rsvp__rings {\n    width: 2rem;\n    height: 2rem;\n    object-fit: contain;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__rings { width: 2.5rem; height: 2.5rem; }\n  }\n\n  .ce-rsvp__subtitle {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-gray-light);\n    text-align: center;\n    margin-bottom: 1.5rem;\n    padding: 0 0.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__subtitle { font-size: var(--ce-text-base); margin-bottom: 2rem; }\n  }\n\n  /* Form */\n  .ce-rsvp__form {\n    width: 100%;\n    max-width: 28rem;\n    display: flex;\n    flex-direction: column;\n    gap: 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__form { gap: 1.25rem; }\n  }\n\n  .ce-rsvp__field {\n    display: flex;\n    flex-direction: column;\n    gap: 0.375rem;\n  }\n\n  .ce-rsvp__label {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-black);\n    font-weight: 400;\n  }\n\n  .ce-rsvp__input,\n  .ce-rsvp__textarea {\n    width: 100%;\n    padding: 0.75rem 1rem;\n    background: rgba(255, 255, 255, 0.7);\n    border: 1px solid rgba(181, 115, 126, 0.2);\n    border-radius: var(--ce-radius-md);\n    color: var(--ce-black);\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    outline: none;\n    transition: border-color 200ms var(--ce-ease);\n  }\n\n  .ce-rsvp__input::placeholder,\n  .ce-rsvp__textarea::placeholder { color: var(--ce-gray-light); }\n\n  .ce-rsvp__input:focus,\n  .ce-rsvp__textarea:focus { border-color: var(--ce-gold); }\n\n  .ce-rsvp__textarea {\n    resize: vertical;\n    min-height: 80px;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__textarea { min-height: 100px; }\n  }\n\n  /* Radio group */\n  .ce-rsvp__radio-group { display: flex; gap: 1rem; }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__radio-group { gap: 1.5rem; }\n  }\n\n  .ce-rsvp__radio-label {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    cursor: pointer;\n    font-size: var(--ce-text-sm);\n    color: var(--ce-black);\n  }\n\n  .ce-rsvp__radio-input {\n    appearance: none;\n    width: 1.125rem;\n    height: 1.125rem;\n    border: 2px solid var(--ce-gold);\n    border-radius: 50%;\n    background: transparent;\n    cursor: pointer;\n    position: relative;\n    flex-shrink: 0;\n  }\n\n  .ce-rsvp__radio-input:checked { border-color: var(--ce-gold); }\n\n  .ce-rsvp__radio-input:checked::after {\n    content: '';\n    position: absolute;\n    top: 3px; left: 3px;\n    width: 8px; height: 8px;\n    border-radius: 50%;\n    background: var(--ce-gold);\n  }\n\n  /* Guest row */\n  .ce-rsvp__guest-row {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 0.75rem;\n  }\n\n  /* Event checklist */\n  .ce-rsvp__events {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    margin-top: 4px;\n    width: 100%;\n  }\n\n  .ce-rsvp__event-item {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 10px 14px;\n    border: 1px solid rgba(181, 115, 126, 0.2);\n    border-radius: var(--ce-radius-md);\n    cursor: pointer;\n    transition: border-color 200ms, background 200ms;\n    background: rgba(255, 255, 255, 0.5);\n  }\n\n  .ce-rsvp__event-item:hover {\n    border-color: rgba(181, 115, 126, 0.4);\n    background: rgba(181, 115, 126, 0.05);\n  }\n\n  .ce-rsvp__event-item.is-selected {\n    border-color: var(--ce-gold);\n    background: rgba(201, 168, 76, 0.08);\n  }\n\n  .ce-rsvp__event-check { display: none; }\n\n  .ce-rsvp__event-tick {\n    flex-shrink: 0;\n    width: 20px;\n    height: 20px;\n    border: 1.5px solid rgba(181, 115, 126, 0.4);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: border-color 200ms, background 200ms;\n  }\n\n  .ce-rsvp__event-item.is-selected .ce-rsvp__event-tick {\n    border-color: var(--ce-gold);\n    background: var(--ce-gold);\n  }\n\n  .ce-rsvp__event-name {\n    flex: 1;\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-black);\n  }\n\n  .ce-rsvp__event-when {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n    gap: 1px;\n    flex-shrink: 0;\n    text-align: right;\n  }\n\n  .ce-rsvp__event-date {\n    font-family: var(--ce-font-body);\n    font-size: 0.7rem;\n    color: var(--ce-gray-light);\n  }\n\n  .ce-rsvp__event-time {\n    font-family: var(--ce-font-body);\n    font-size: 0.7rem;\n    font-weight: 600;\n    color: var(--ce-gold);\n    white-space: nowrap;\n  }\n\n  /* Submit */\n  .ce-rsvp__submit {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.5rem;\n    width: 100%;\n    padding: 0.75rem 2rem;\n    background-color: var(--ce-gold);\n    color: var(--ce-white);\n    font-family: var(--ce-font-body);\n    font-weight: 500;\n    font-size: var(--ce-text-sm);\n    border: none;\n    border-radius: var(--ce-radius-full);\n    cursor: pointer;\n    box-shadow: var(--ce-shadow-gold);\n    transition: all 300ms var(--ce-ease);\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__submit { font-size: var(--ce-text-base); }\n  }\n\n  .ce-rsvp__submit:hover {\n    background-color: var(--ce-gold-dark);\n    transform: translateY(-2px);\n    box-shadow: var(--ce-shadow-gold-lg);\n  }\n\n  /* Success */\n  .ce-rsvp__success {\n    text-align: center;\n    padding: 2.5rem 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__success { padding: 3rem 1rem; }\n  }\n\n  .ce-rsvp__success-icon {\n    width: 4rem;\n    height: 4rem;\n    background: rgba(181, 115, 126, 0.2);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin: 0 auto 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__success-icon { width: 5rem; height: 5rem; margin-bottom: 1.5rem; }\n  }\n\n  .ce-rsvp__success-title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-2xl);\n    color: var(--ce-black);\n    margin-bottom: 0.75rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__success-title { font-size: var(--ce-text-3xl); margin-bottom: 1rem; }\n  }\n\n  .ce-rsvp__success-text {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-gray-light);\n  }\n\n  @media (min-width: 640px) {\n    .ce-rsvp__success-text { font-size: var(--ce-text-base); }\n  }\n"
                        }
                    }), (0, r.jsx)("section", {
                        id: "rsvp",
                        ref: o,
                        className: "ce-rsvp",
                        "aria-label": "RSVP",
                        children: (0, r.jsxs)("div", {
                            className: "ce-rsvp__layout",
                            children: [(0, r.jsx)("div", {
                                className: "ce-rsvp__illustration",
                                children: (0, r.jsxs)("div", {
                                    style: {
                                        position: "relative"
                                    },
                                    children: [d ? (0, r.jsx)("iframe", {
                                        src: "https://www.youtube.com/embed/".concat(d, "?rel=0&modestbranding=1&vq=hd1080&hd=1"),
                                        title: (null == (n = l.videoSection) ? void 0 : n.videoTitle) || "Our Story",
                                        className: "ce-rsvp__illustration-img",
                                        style: {
                                            border: "none"
                                        },
                                        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                        allowFullScreen: !0
                                    }) : (0, r.jsx)("img", {
                                        src: "/assets/christian-elegance/rsvp-church-watercolor.png",
                                        alt: "Couple walking toward church",
                                        className: "ce-rsvp__illustration-img"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-corner-tl"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-corner-br"
                                    })]
                                })
                            }), (0, r.jsxs)("div", {
                                className: "ce-rsvp__form-wrap",
                                children: [(0, r.jsx)("h2", {
                                    className: "ce-rsvp__form-title",
                                    children: "RSVP"
                                }), (0, r.jsxs)("div", {
                                    className: "ce-rsvp__divider-row",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-rsvp__divider-line"
                                    }), (0, r.jsx)("img", {
                                        src: "/assets/christian-elegance/floral-divider.png",
                                        alt: "",
                                        className: "ce-rsvp__rings"
                                    }), (0, r.jsx)("div", {
                                        className: "ce-rsvp__divider-line"
                                    })]
                                }), (0, r.jsx)("p", {
                                    className: "ce-rsvp__subtitle",
                                    children: "We would be honored by your presence as we begin our new life together."
                                }), m ? (0, r.jsxs)("div", {
                                    className: "ce-rsvp__success",
                                    children: [(0, r.jsx)("div", {
                                        className: "ce-rsvp__success-icon",
                                        children: (0, r.jsx)(O.A, {
                                            className: "w-8 h-8 sm:w-10 sm:h-10",
                                            style: {
                                                color: "var(--ce-gold)"
                                            }
                                        })
                                    }), (0, r.jsx)("h3", {
                                        className: "ce-rsvp__success-title",
                                        children: "Thank You!"
                                    }), (0, r.jsx)("p", {
                                        className: "ce-rsvp__success-text",
                                        children: "Your RSVP has been received. We look forward to celebrating with you!"
                                    })]
                                }) : (0, r.jsxs)("form", {
                                    className: "ce-rsvp__form",
                                    onSubmit: S,
                                    children: [(0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("label", {
                                            className: "ce-rsvp__label",
                                            htmlFor: "ce-rsvp-name",
                                            children: "Full Name"
                                        }), (0, r.jsx)("input", {
                                            id: "ce-rsvp-name",
                                            className: "ce-rsvp__input",
                                            type: "text",
                                            placeholder: "Enter your full name",
                                            value: N.name,
                                            onChange: e => T("name", e.target.value),
                                            required: !0
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("label", {
                                            className: "ce-rsvp__label",
                                            htmlFor: "ce-rsvp-email",
                                            children: "Email"
                                        }), (0, r.jsx)("input", {
                                            id: "ce-rsvp-email",
                                            className: "ce-rsvp__input",
                                            type: "email",
                                            placeholder: "Enter your email",
                                            value: N.email,
                                            onChange: e => T("email", e.target.value),
                                            required: !0
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("span", {
                                            className: "ce-rsvp__label",
                                            children: "Will you be attending?"
                                        }), (0, r.jsxs)("div", {
                                            className: "ce-rsvp__radio-group",
                                            children: [(0, r.jsxs)("label", {
                                                className: "ce-rsvp__radio-label",
                                                children: [(0, r.jsx)("input", {
                                                    type: "radio",
                                                    name: "attending",
                                                    value: "yes",
                                                    checked: "yes" === x,
                                                    onChange: () => b("yes"),
                                                    className: "ce-rsvp__radio-input"
                                                }), "Joyfully Accept"]
                                            }), (0, r.jsxs)("label", {
                                                className: "ce-rsvp__radio-label",
                                                children: [(0, r.jsx)("input", {
                                                    type: "radio",
                                                    name: "attending",
                                                    value: "no",
                                                    checked: "no" === x,
                                                    onChange: () => b("no"),
                                                    className: "ce-rsvp__radio-input"
                                                }), "Regretfully Decline"]
                                            })]
                                        })]
                                    }), A && (0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("span", {
                                            className: "ce-rsvp__label",
                                            children: "Events You'll Attend"
                                        }), (0, r.jsx)("div", {
                                            className: "ce-rsvp__events",
                                            children: C.map(e => {
                                                let n = j.includes(e.id);
                                                return (0, r.jsxs)("label", {
                                                    className: "ce-rsvp__event-item".concat(n ? " is-selected" : ""),
                                                    children: [(0, r.jsx)("input", {
                                                        type: "checkbox",
                                                        checked: n,
                                                        onChange: () => {
                                                            var n;
                                                            return n = e.id, void w(e => e.includes(n) ? e.filter(e => e !== n) : [...e, n])
                                                        },
                                                        className: "ce-rsvp__event-check"
                                                    }), (0, r.jsx)("span", {
                                                        className: "ce-rsvp__event-tick",
                                                        "aria-hidden": "true",
                                                        children: n && (0, r.jsx)("svg", {
                                                            width: "10",
                                                            height: "8",
                                                            viewBox: "0 0 10 8",
                                                            fill: "none",
                                                            children: (0, r.jsx)("path", {
                                                                d: "M1 4L3.8 7L9 1",
                                                                stroke: "white",
                                                                strokeWidth: "1.8",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round"
                                                            })
                                                        })
                                                    }), (0, r.jsx)("span", {
                                                        className: "ce-rsvp__event-name",
                                                        children: e.name
                                                    }), (e.date || e.time) && (0, r.jsxs)("span", {
                                                        className: "ce-rsvp__event-when",
                                                        children: [e.date && (0, r.jsx)("span", {
                                                            className: "ce-rsvp__event-date",
                                                            children: e.date
                                                        }), e.time && (0, r.jsx)("span", {
                                                            className: "ce-rsvp__event-time",
                                                            children: e.time
                                                        })]
                                                    })]
                                                }, e.id)
                                            })
                                        })]
                                    }), "yes" === x && (0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("span", {
                                            className: "ce-rsvp__label",
                                            children: "Number of Guests"
                                        }), (0, r.jsxs)("div", {
                                            className: "ce-rsvp__guest-row",
                                            children: [(0, r.jsxs)("div", {
                                                children: [(0, r.jsx)("label", {
                                                    className: "ce-rsvp__label",
                                                    htmlFor: "ce-rsvp-adults",
                                                    style: {
                                                        fontSize: "0.72rem",
                                                        opacity: .7
                                                    },
                                                    children: "Adults"
                                                }), (0, r.jsx)("select", {
                                                    id: "ce-rsvp-adults",
                                                    className: "ce-rsvp__input",
                                                    value: N.adults,
                                                    onChange: e => T("adults", e.target.value),
                                                    style: {
                                                        padding: "0.6rem 0.75rem"
                                                    },
                                                    children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                                        value: e,
                                                        children: e
                                                    }, e))
                                                })]
                                            }), (0, r.jsxs)("div", {
                                                children: [(0, r.jsx)("label", {
                                                    className: "ce-rsvp__label",
                                                    htmlFor: "ce-rsvp-kids",
                                                    style: {
                                                        fontSize: "0.72rem",
                                                        opacity: .7
                                                    },
                                                    children: "Children"
                                                }), (0, r.jsx)("select", {
                                                    id: "ce-rsvp-kids",
                                                    className: "ce-rsvp__input",
                                                    value: N.kids,
                                                    onChange: e => T("kids", e.target.value),
                                                    style: {
                                                        padding: "0.6rem 0.75rem"
                                                    },
                                                    children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                                        value: e,
                                                        children: e
                                                    }, e))
                                                })]
                                            })]
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "ce-rsvp__field",
                                        children: [(0, r.jsx)("label", {
                                            className: "ce-rsvp__label",
                                            htmlFor: "ce-rsvp-message",
                                            children: "Message (Optional)"
                                        }), (0, r.jsx)("textarea", {
                                            id: "ce-rsvp-message",
                                            className: "ce-rsvp__textarea",
                                            placeholder: "Leave a message for the couple",
                                            value: N.message,
                                            onChange: e => T("message", e.target.value)
                                        })]
                                    }), v && (0, r.jsx)("p", {
                                        style: {
                                            color: "#c53030",
                                            fontSize: "0.9rem",
                                            textAlign: "center"
                                        },
                                        children: v
                                    }), (0, r.jsxs)("button", {
                                        type: "submit",
                                        className: "ce-rsvp__submit",
                                        disabled: g,
                                        children: [(0, r.jsx)(U.A, {
                                            className: "w-4 h-4"
                                        }), g ? "Sending..." : "Send RSVP"]
                                    })]
                                })]
                            })]
                        })
                    })]
                })
            }
            c.Ay.registerPlugin(d.u);
            var H = t(98267),
                J = t(85921);

            function X() {
                let e = (0, a.useRef)(null),
                    {
                        livestream: n,
                        sectionVisibility: t,
                        slug: i
                    } = (0, s.d)(),
                    [o, l] = (0, a.useState)(!1);
                if ((0, a.useEffect)(() => l(!0), []), (null == t ? void 0 : t.showLivestream) === !1 || !(null == n ? void 0 : n.livestreamEnabled) || !(null == n ? void 0 : n.livestreamUrl)) return null;
                let d = (0, H.e)(n.livestreamUrl, i);
                return (0, f.L)(() => {
                    o && c.Ay.from(".ce-livestream__content", {
                        y: 40,
                        opacity: 0,
                        filter: "blur(6px)",
                        duration: 1.4,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 80%"
                        }
                    })
                }, {
                    scope: e,
                    dependencies: [o]
                }), (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-livestream {\n    position: relative;\n    overflow: hidden;\n    padding: clamp(3rem, 8vw, 5rem) var(--ce-padding-x);\n    background: linear-gradient(180deg, var(--ce-white) 0%, #fdf6f3 50%, var(--ce-white) 100%);\n    text-align: center;\n  }\n\n  .ce-livestream__content {\n    max-width: 600px;\n    margin: 0 auto;\n    position: relative;\n    z-index: 5;\n  }\n\n  .ce-livestream__divider {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1rem;\n  }\n\n  .ce-livestream__divider img {\n    width: clamp(80px, 30vw, 140px);\n    height: auto;\n    object-fit: contain;\n  }\n\n  .ce-livestream__title {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-4xl);\n    color: var(--ce-black);\n    margin-bottom: 0.75rem;\n    line-height: 1.2;\n  }\n\n  .ce-livestream__subtitle {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: rgba(21, 21, 21, 0.6);\n    line-height: 1.7;\n    margin-bottom: 2rem;\n    max-width: 400px;\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .ce-livestream__btn {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.75rem;\n    padding: 0.85rem 2.5rem;\n    background-color: var(--ce-gold);\n    color: var(--ce-white);\n    font-family: var(--ce-font-body);\n    font-weight: 500;\n    font-size: var(--ce-text-sm);\n    border-radius: 50px;\n    text-decoration: none;\n    letter-spacing: 0.03em;\n    box-shadow: var(--ce-shadow-gold);\n    transition: all 300ms var(--ce-ease);\n  }\n\n  .ce-livestream__btn:hover {\n    background-color: var(--ce-gold-dark);\n    transform: translateY(-2px);\n    box-shadow: var(--ce-shadow-gold-lg);\n  }\n\n  .ce-livestream__note {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    color: rgba(21, 21, 21, 0.4);\n    margin-top: 1.5rem;\n    font-style: italic;\n  }\n"
                        }
                    }), (0, r.jsx)("section", {
                        ref: e,
                        className: "ce-livestream",
                        "aria-label": "Watch live",
                        children: (0, r.jsxs)("div", {
                            className: "ce-livestream__content",
                            children: [(0, r.jsx)("div", {
                                className: "ce-livestream__divider",
                                children: (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/floral-divider.png",
                                    alt: ""
                                })
                            }), (0, r.jsx)("h2", {
                                className: "ce-livestream__title",
                                children: "Watch Live"
                            }), (0, r.jsx)("p", {
                                className: "ce-livestream__subtitle",
                                children: "Can't make it in person? Join us virtually as we celebrate this beautiful moment together."
                            }), (0, r.jsxs)("a", {
                                href: d,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "ce-livestream__btn",
                                children: [(0, r.jsx)(J.A, {
                                    className: "w-5 h-5",
                                    style: {
                                        fill: "currentColor"
                                    }
                                }), "Join Live Stream"]
                            }), (0, r.jsx)("p", {
                                className: "ce-livestream__note",
                                children: "The live stream will begin 30 minutes before the ceremony"
                            })]
                        })
                    })]
                })
            }

            function Q(e) {
                let {
                    demo: n
                } = e, t = (0, a.useRef)(null), i = (0, s.d)(), {
                    coupleDetails: o,
                    weddingDetails: l
                } = i, [d, p] = (0, a.useState)(!1);
                (0, a.useEffect)(() => p(!0), []);
                let u = (null == o ? void 0 : o.groomFirstName) || "Groom",
                    m = (null == o ? void 0 : o.brideFirstName) || "Bride";
                return (0, f.L)(() => {
                    d && (c.Ay.from(".ce-footer__names", {
                        y: 30,
                        opacity: 0,
                        filter: "blur(10px)",
                        duration: 1.3,
                        delay: .1,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: t.current,
                            start: "top 85%"
                        }
                    }), c.Ay.utils.toArray(".ce-footer__social-link").forEach((e, n) => {
                        c.Ay.from(e, {
                            y: 20,
                            opacity: 0,
                            filter: "blur(4px)",
                            duration: .9,
                            delay: .4 + .1 * n,
                            ease: "expo.out",
                            scrollTrigger: {
                                trigger: t.current,
                                start: "top 85%"
                            }
                        })
                    }), c.Ay.from(".ce-footer__verse", {
                        clipPath: "inset(100% 0 0 0)",
                        opacity: 0,
                        duration: 1.2,
                        delay: .3,
                        ease: "expo.out",
                        scrollTrigger: {
                            trigger: t.current,
                            start: "top 85%"
                        }
                    }))
                }, {
                    scope: t,
                    dependencies: [d]
                }), (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-footer {\n    position: relative;\n    overflow: hidden;\n    padding: 3rem var(--ce-padding-x);\n    background: linear-gradient(180deg, #f9eeea 0%, #f0ddd6 50%, #e8cfc7 100%);\n    color: var(--ce-black);\n    text-align: center;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer { padding: 4rem var(--ce-padding-x); }\n  }\n\n  /* Background watermark names */\n  .ce-footer__watermark {\n    position: absolute;\n    inset: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    pointer-events: none;\n    overflow: hidden;\n  }\n\n  .ce-footer__watermark-text {\n    font-family: var(--ce-font-script);\n    font-size: 15vw;\n    color: var(--ce-black);\n    opacity: 0.05;\n    white-space: nowrap;\n    line-height: 1;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__watermark-text { font-size: 20vw; }\n  }\n\n  /* Cross decorations */\n  .ce-footer__cross-deco-1 {\n    position: absolute;\n    top: 2.5rem;\n    left: 2rem;\n    opacity: 0.15;\n    pointer-events: none;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__cross-deco-1 { left: 2.5rem; }\n  }\n\n  .ce-footer__cross-deco-2 {\n    position: absolute;\n    bottom: 2.5rem;\n    right: 2rem;\n    opacity: 0.15;\n    pointer-events: none;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__cross-deco-2 { right: 2.5rem; }\n  }\n\n  /* Content */\n  .ce-footer__content {\n    position: relative;\n    z-index: 10;\n    max-width: 600px;\n    margin: 0 auto;\n  }\n\n  .ce-footer__cross {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__cross { margin-bottom: 1.5rem; }\n  }\n\n  .ce-footer__cross img {\n    width: 50px;\n    height: 50px;\n    object-fit: contain;\n    filter: brightness(1.5);\n  }\n\n  /* Couple caricature */\n  .ce-footer__caricature {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 1.5rem;\n  }\n\n  .ce-footer__caricature-img {\n    width: clamp(160px, 45vw, 230px);\n    height: auto;\n    object-fit: contain;\n    filter: drop-shadow(0 6px 20px rgba(196, 104, 122, 0.12));\n  }\n\n  .ce-footer__names {\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-4xl);\n    color: var(--ce-black);\n    margin-bottom: 0.75rem;\n    line-height: 1.3;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__names { font-size: var(--ce-text-5xl); margin-bottom: 1rem; }\n  }\n\n  .ce-footer__ampersand {\n    color: var(--ce-gold);\n  }\n\n  .ce-footer__date {\n    font-family: var(--ce-font-serif);\n    font-size: var(--ce-text-lg);\n    color: var(--ce-gray-light);\n    margin-bottom: 1.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__date { font-size: var(--ce-text-xl); margin-bottom: 2rem; }\n  }\n\n  .ce-footer__verse {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: var(--ce-gray-light);\n    max-width: 28rem;\n    margin: 0 auto 1.5rem;\n    line-height: 1.7;\n    padding: 0 1rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__verse { font-size: var(--ce-text-base); margin-bottom: 2rem; }\n  }\n\n  .ce-footer__verse-ref {\n    display: block;\n    color: var(--ce-gold);\n    margin-top: 0.5rem;\n  }\n\n  /* Social links */\n  .ce-footer__social {\n    display: flex;\n    justify-content: center;\n    gap: 0.75rem;\n    margin-bottom: 1.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__social { gap: 1rem; margin-bottom: 2rem; }\n  }\n\n  .ce-footer__social-link {\n    width: 2.25rem;\n    height: 2.25rem;\n    background: rgba(181, 115, 126, 0.12);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--ce-black);\n    text-decoration: none;\n    transition: background-color 300ms var(--ce-ease);\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__social-link { width: 2.5rem; height: 2.5rem; }\n  }\n\n  .ce-footer__social-link:hover {\n    background: var(--ce-gold);\n  }\n\n  /* Rings divider */\n  .ce-footer__rings-divider {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.75rem;\n    margin-bottom: 1.5rem;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__rings-divider { gap: 1rem; margin-bottom: 2rem; }\n  }\n\n  .ce-footer__rings-line {\n    height: 1px;\n    width: 3rem;\n    background-color: rgba(181, 115, 126, 0.3);\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__rings-line { width: 4rem; }\n  }\n\n  .ce-footer__rings-img {\n    width: 1.5rem;\n    height: 1.5rem;\n    object-fit: contain;\n    opacity: 0.5;\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__rings-img { width: 2rem; height: 2rem; }\n  }\n\n  /* Credit */\n  .ce-footer__credit {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    color: var(--ce-gray-light);\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__credit { font-size: var(--ce-text-sm); }\n  }\n\n  /* Brand promotion — prominent */\n  .ce-footer__brand-promo {\n    margin-top: 1.5rem;\n    text-align: center;\n  }\n\n  .ce-footer__brand-label {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-sm);\n    color: rgba(21, 21, 21, 0.5);\n    margin-bottom: 0.5rem;\n  }\n\n  .ce-footer__brand-link {\n    display: inline-block;\n    font-family: var(--ce-font-script);\n    font-size: var(--ce-text-3xl);\n    color: var(--ce-gold);\n    text-decoration: none;\n    transition: all 300ms var(--ce-ease);\n    margin-bottom: 0.5rem;\n  }\n\n  .ce-footer__brand-link:hover {\n    color: var(--ce-gold-dark);\n    transform: scale(1.05);\n  }\n\n  @media (min-width: 640px) {\n    .ce-footer__brand-link { font-size: var(--ce-text-4xl); }\n  }\n\n  .ce-footer__brand-tagline {\n    font-family: var(--ce-font-body);\n    font-size: var(--ce-text-xs);\n    color: rgba(21, 21, 21, 0.4);\n    letter-spacing: 0.05em;\n  }\n"
                        }
                    }), (0, r.jsxs)("footer", {
                        ref: t,
                        className: "ce-footer",
                        "aria-label": "Footer",
                        children: [(0, r.jsx)("div", {
                            className: "ce-footer__watermark",
                            "aria-hidden": "true",
                            children: (0, r.jsxs)("span", {
                                className: "ce-footer__watermark-text",
                                children: [u, " & ", m]
                            })
                        }), (0, r.jsxs)("div", {
                            className: "ce-footer__content",
                            children: [(0, r.jsxs)("h2", {
                                className: "ce-footer__names",
                                children: [u, " ", (0, r.jsx)("span", {
                                    className: "ce-footer__ampersand",
                                    children: "&"
                                }), " ", m]
                            }), "shashank-nikitha-wedding-invitation" !== i.slug && (0, r.jsx)("p", {
                                className: "ce-footer__verse",
                                children: "Christ is the cornerstone and the cornerstone was laid on 25 Jan 2026"
                            }), (0, r.jsxs)("div", {
                                className: "ce-footer__rings-divider",
                                children: [(0, r.jsx)("div", {
                                    className: "ce-footer__rings-line"
                                }), (0, r.jsx)("img", {
                                    src: "/assets/christian-elegance/floral-divider.png",
                                    alt: "",
                                    className: "ce-footer__rings-img"
                                }), (0, r.jsx)("div", {
                                    className: "ce-footer__rings-line"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "ce-footer__brand-promo",
                                children: [(0, r.jsx)("p", {
                                    className: "ce-footer__brand-label",
                                    children: "This invite is made by"
                                }), (0, r.jsx)("a", {
                                    href: "https://myshaadhilink.in",
                                    className: "ce-footer__brand-link",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: "MyShaadhi Link"
                                }), (0, r.jsx)("p", {
                                    className: "ce-footer__brand-tagline",
                                    children: "Beautiful wedding invitations for your special day"
                                })]
                            })]
                        })]
                    })]
                })
            }

            function $() {
                let e = (0, a.useRef)(null),
                    n = (0, a.useRef)(function() {
                        let e = [];
                        for (let n = 0; n < 18; n++) e.push({
                            x: 5 + 90 * Math.random(),
                            size: 18 + 22 * Math.random(),
                            opacity: .25 + .35 * Math.random(),
                            rotation: 360 * Math.random(),
                            delay: 1.2 * n + 2 * Math.random(),
                            fallDur: 12 + 10 * Math.random(),
                            swayAmp: 30 + 50 * Math.random(),
                            swayDur: 3 + 3 * Math.random(),
                            tumble: 90 + 180 * Math.random()
                        });
                        return e
                    }());
                return (0, a.useEffect)(() => {
                    if (!e.current) return;
                    let t = e.current.querySelectorAll(".ce-petal"),
                        r = c.Ay.context(() => {
                            t.forEach((e, t) => {
                                let r = n.current[t];
                                r && (c.Ay.fromTo(e, {
                                    y: "-10vh",
                                    opacity: 0
                                }, {
                                    y: "110vh",
                                    opacity: r.opacity,
                                    rotation: "+=".concat(r.tumble),
                                    duration: r.fallDur,
                                    delay: r.delay,
                                    repeat: -1,
                                    ease: "none",
                                    onRepeat: () => {
                                        c.Ay.set(e, {
                                            left: "".concat(5 + 90 * Math.random(), "%")
                                        })
                                    }
                                }), c.Ay.to(e, {
                                    x: "+=".concat(r.swayAmp),
                                    duration: r.swayDur,
                                    repeat: -1,
                                    yoyo: !0,
                                    ease: "sine.inOut",
                                    delay: r.delay
                                }))
                            })
                        }, e);
                    return () => r.revert()
                }, []), (0, r.jsx)("div", {
                    ref: e,
                    style: {
                        position: "fixed",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: 50,
                        overflow: "hidden"
                    },
                    "aria-hidden": "true",
                    children: n.current.map((e, n) => (0, r.jsx)("img", {
                        src: "/assets/christian-elegance/scatter-petal-1.png",
                        alt: "",
                        className: "ce-petal",
                        style: {
                            position: "absolute",
                            left: "".concat(e.x, "%"),
                            top: 0,
                            width: "".concat(e.size, "px"),
                            height: "auto",
                            opacity: 0,
                            transform: "rotate(".concat(e.rotation, "deg)"),
                            willChange: "transform"
                        }
                    }, n))
                })
            }

            function Z(e) {
                let {
                    onOpen: n,
                    onMusicStart: t,
                    videoSrc: s = "/assets/christian-elegance/envelope-opening.mp4",
                    posterSrc: i = "/assets/christian-elegance/envelope-opening-poster.jpg"
                } = e, o = (0, a.useRef)(null), l = (0, a.useRef)(null), [c, d] = (0, a.useState)(!1), [p, u] = (0, a.useState)(!1), m = (0, a.useRef)(null), h = (0, a.useRef)(t);
                (0, a.useEffect)(() => {
                    h.current = t
                }, [t]);
                let g = (0, a.useCallback)(e => {
                    l.current = e
                }, []);
                (0, a.useEffect)(() => () => {
                    m.current && window.clearTimeout(m.current)
                }, []);
                let _ = (0, a.useCallback)(() => {
                        var e;
                        let t = o.current,
                            r = l.current;
                        r && (r.pause(), r.currentTime = 0), null == (e = h.current) || e.call(h), n(), t && t.classList.add("ce-env-overlay--dissolving"), m.current = window.setTimeout(() => {
                            t && (t.style.display = "none")
                        }, 700)
                    }, [n]),
                    v = (0, a.useCallback)(() => {
                        if (c) return;
                        d(!0);
                        let e = l.current;
                        if (!e) return void _();
                        e.play().then(() => {
                            u(!0), m.current = window.setTimeout(() => {
                                _()
                            }, 2800)
                        }).catch(() => {
                            _()
                        })
                    }, [c, _]),
                    y = (0, a.useCallback)(e => {
                        e.stopPropagation(), l.current && l.current.pause(), m.current && window.clearTimeout(m.current), _()
                    }, [_]);
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .ce-env-overlay {\n    position: fixed;\n    inset: 0;\n    z-index: 200;\n    cursor: pointer;\n    overflow: hidden;\n    background: #f5ede0;\n    -webkit-tap-highlight-color: transparent;\n    transition: opacity 0.6s ease-out;\n  }\n\n  .ce-env-overlay--dissolving {\n    opacity: 0;\n    pointer-events: none;\n  }\n\n  /* Poster — shown before video plays */\n  .ce-env-poster {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: center 42%;\n    transform: scale(1.15);\n    transform-origin: center 42%;\n    z-index: 2;\n    transition: opacity 0.15s ease-out;\n  }\n\n  .ce-env-poster--hidden {\n    opacity: 0;\n  }\n\n  /* Video — scale matches poster so opening animation is seamless */\n  .ce-env-video {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: center 42%;\n    transform: scale(1.15);\n    transform-origin: center 42%;\n    z-index: 1;\n  }\n\n  /* Tap hint */\n  .ce-env-hint {\n    position: absolute;\n    bottom: 2.5rem;\n    left: 50%;\n    transform: translateX(-50%);\n    z-index: 4;\n    font-family: var(--ce-font-body, sans-serif);\n    font-size: 0.65rem;\n    font-weight: 400;\n    letter-spacing: 0.22em;\n    text-transform: uppercase;\n    color: rgba(100, 60, 70, 0.55);\n    pointer-events: none;\n    animation: ce-env-hint-pulse 2.2s ease-in-out infinite;\n  }\n\n  @keyframes ce-env-hint-pulse {\n    0%, 100% { opacity: 0.55; }\n    50% { opacity: 1; }\n  }\n\n  /* Skip button */\n  .ce-env-skip {\n    position: absolute;\n    bottom: 2rem;\n    right: 1.5rem;\n    z-index: 5;\n    font-family: var(--ce-font-body, sans-serif);\n    font-size: 0.65rem;\n    font-weight: 400;\n    letter-spacing: 0.18em;\n    text-transform: uppercase;\n    color: rgba(255, 255, 255, 0.5);\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 0.5rem;\n    transition: color 0.3s ease;\n    opacity: 0;\n    animation: ce-env-skip-in 0.4s ease-out 1.2s forwards;\n  }\n\n  .ce-env-skip:hover {\n    color: rgba(255, 255, 255, 0.85);\n  }\n\n  @keyframes ce-env-skip-in {\n    to { opacity: 1; }\n  }\n"
                        }
                    }), (0, r.jsxs)("div", {
                        ref: o,
                        className: "ce-env-overlay",
                        onClick: v,
                        children: [(0, r.jsx)("video", {
                            ref: g,
                            className: "ce-env-video",
                            playsInline: !0,
                            preload: "auto",
                            src: s
                        }), (0, r.jsx)("img", {
                            src: i,
                            alt: "",
                            className: "ce-env-poster".concat(p ? " ce-env-poster--hidden" : "")
                        }), !c && (0, r.jsx)("span", {
                            className: "ce-env-hint",
                            children: "Tap to open"
                        }), c && (0, r.jsx)("button", {
                            className: "ce-env-skip",
                            onClick: y,
                            type: "button",
                            children: "Skip"
                        })]
                    })]
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            let K = [u().variable, h().variable, _().variable, y().variable].join(" ");

            function ee(e) {
                var n, t, s, o, p, u, m, h, g, _;
                let {
                    invitation: v,
                    guestName: y,
                    embed: f = !1,
                    demo: x = !1
                } = e, b = v.sectionVisibility, {
                    coupleDetails: j
                } = v, [w, N] = (0, a.useState)(f), k = (0, a.useRef)(null), [C, A] = (0, a.useState)(!1), S = f ? null : null != (_ = null == (s = v.backgroundMusic) || null == (t = s.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? _ : "https://invite.myshaadhilink.in/wp-content/uploads/2026/04/church.mp3";
                (0, a.useEffect)(() => {
                    if (!S || f) return;
                    let e = new Audio(S);
                    return e.loop = !0, e.volume = .5, e.onplay = () => A(!0), e.onpause = () => A(!1), k.current = e, () => {
                        e.pause(), e.src = "", k.current = null
                    }
                }, [S, f]);
                let M = (0, a.useCallback)(() => {
                        var e;
                        null == (e = k.current) || e.play().catch(() => {})
                    }, []),
                    D = (0, a.useCallback)(() => {
                        let e = k.current;
                        e && (e.paused ? e.play().catch(() => {}) : e.pause())
                    }, []);
                (0, i._)({
                    shouldPause: () => !!k.current && !k.current.paused,
                    pause: () => {
                        var e;
                        return null == (e = k.current) ? void 0 : e.pause()
                    },
                    resume: () => {
                        var e;
                        null == (e = k.current) || e.play().catch(() => {})
                    }
                }), (0, a.useEffect)(() => {
                    "mediaSession" in navigator && (navigator.mediaSession.metadata = new MediaMetadata({
                        title: "".concat((null == j ? void 0 : j.groomFirstName) || "Prem", " & ").concat((null == j ? void 0 : j.brideFirstName) || "Reena", " Wedding"),
                        artist: "MyShaadhi Link",
                        artwork: []
                    }))
                }, [j]);
                let E = (0, a.useCallback)(() => {
                    N(!0)
                }, []);
                return (0, a.useEffect)(() => (w ? document.body.style.overflow = "" : document.body.style.overflow = "hidden", () => {
                    document.body.style.overflow = ""
                }), [w]), (0, a.useEffect)(() => {
                    if (!w) return;
                    let e = new l.default({
                        duration: 1.2,
                        easing: e => 1 - Math.pow(1 - e, 4),
                        touchMultiplier: 1.5
                    });
                    e.on("scroll", d.u.update);
                    let n = n => {
                        e.raf(1e3 * n)
                    };
                    c.Ay.ticker.add(n), c.Ay.ticker.lagSmoothing(0);
                    let t = () => {
                        requestAnimationFrame(() => d.u.refresh())
                    };
                    return t(), window.addEventListener("load", t), () => {
                        window.removeEventListener("load", t), c.Ay.ticker.remove(n), e.destroy()
                    }
                }, [w]), (0, r.jsxs)("div", {
                    className: "ce-template ".concat(K).concat(f ? " ce-template--embed" : ""),
                    children: [!f && (0, r.jsx)(Z, {
                        groomName: (null == j ? void 0 : j.groomFirstName) || "Groom",
                        brideName: (null == j ? void 0 : j.brideFirstName) || "Bride",
                        guestName: y,
                        onOpen: E,
                        onMusicStart: M,
                        videoSrc: (null == (u = v.christianElegance) || null == (p = u.ceEnvelopeVideo) || null == (o = p.node) ? void 0 : o.mediaItemUrl) || void 0,
                        posterSrc: (null == (g = v.christianElegance) || null == (h = g.ceEnvelopePoster) || null == (m = h.node) ? void 0 : m.sourceUrl) || void 0
                    }), (0, r.jsx)($, {}), (null == b ? void 0 : b.showHero) !== !1 && (0, r.jsx)(T, {
                        guestName: y,
                        isRevealed: w
                    }), "shashank-nikitha-wedding-invitation" === v.slug && (0, r.jsx)(L, {}), (null == b ? void 0 : b.showCouple) !== !1 && (0, r.jsx)(z, {}), (null == b ? void 0 : b.showEvents) !== !1 && (0, r.jsx)(F, {}), (null == b ? void 0 : b.showGallery) !== !1 && (0, r.jsx)(V, {}), (0, r.jsx)(X, {}), (null == b ? void 0 : b.showRsvp) !== !1 && (0, r.jsx)(Y, {}), (0, r.jsx)(Q, {
                        demo: x
                    }), w && !f && S && (0, r.jsxs)("button", {
                        type: "button",
                        className: "ce-music".concat(C ? " ce-music--playing" : ""),
                        onClick: D,
                        "aria-label": C ? "Mute music" : "Play music",
                        children: [(0, r.jsx)("span", {
                            className: "ce-music__icon",
                            "aria-hidden": "true",
                            children: "♪"
                        }), (0, r.jsx)("span", {
                            children: C ? "Sound On" : "Sound Off"
                        })]
                    })]
                })
            }

            function en(e) {
                var n, t, a, i;
                let {
                    invitation: l,
                    guestName: c,
                    embed: d = !1,
                    demo: p = !1
                } = e, u = d ? null : null != (i = null == (a = l.backgroundMusic) || null == (t = a.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? i : "https://invite.myshaadhilink.in/wp-content/uploads/2026/04/church.mp3";
                return (0, r.jsx)(s.A, {
                    invitation: l,
                    children: (0, r.jsx)(o.A, {
                        musicUrl: u,
                        children: (0, r.jsx)(ee, {
                            invitation: l,
                            guestName: c,
                            embed: d,
                            demo: p
                        })
                    })
                })
            }
        },
        50470: () => {},
        51965: () => {},
        54347: () => {},
        55800: () => {},
        56347: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => eu
            });
            var r = t(95155);
            t(92597);
            var a = t(12115),
                s = t(19882),
                i = t(62994),
                o = t(62996),
                l = t(92691),
                c = t(47605),
                d = t(55580),
                p = t(39957),
                u = t(15239),
                m = t(43711);

            function h(e) {
                var n, t;
                let {
                    guestName: i,
                    coverPhoto: o
                } = e, l = (0, a.useRef)(null), d = (0, s.d)(), {
                    coupleDetails: h,
                    weddingDetails: g
                } = d, _ = (null == h || null == (n = h.groomFirstName) ? void 0 : n.trim()) || "Aarav", v = (null == h || null == (t = h.brideFirstName) ? void 0 : t.trim()) || "Mira", y = "chaitanya-sailalitha-wedding-invitation" === d.slug, f = "krishna-kanth-bandi-shivathmika-mamindla-wedding-invitation" === d.slug, x = (null == g ? void 0 : g.weddingTime) || "7:00 PM onwards", b = null !== o ? o || "/assets/royal-premium/ext-couple-hero.jpg" : null, j = (0, m.Sb)(null == g ? void 0 : g.weddingDate) || (null == g ? void 0 : g.weddingDateDisplay) || "A Beautiful Day Ahead", w = _.split(""), N = v.split("");
                return (0, p.L)(() => {
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    });
                    e.from(".rp-hero__photo", {
                        scale: 1.15,
                        duration: 2,
                        ease: "power2.out"
                    }), e.from(".rp-hero__line", {
                        scaleX: 0,
                        duration: .8,
                        ease: "power2.inOut"
                    }, "-=1.2"), e.from(".rp-hero__ganesha", {
                        scale: .7,
                        opacity: 0,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }, "-=0.5"), e.from(".rp-hero__label", {
                        y: 14,
                        opacity: 0,
                        duration: .6
                    }, "-=0.3"), e.from(".rp-hero__char", {
                        y: 60,
                        opacity: 0,
                        rotateX: -40,
                        stagger: .04,
                        duration: .8,
                        ease: "back.out(1.8)"
                    }, "-=0.2"), e.from(".rp-hero__amp", {
                        scale: 0,
                        opacity: 0,
                        duration: .5,
                        ease: "back.out(2)"
                    }, "-=0.5"), e.from(".rp-hero__chip", {
                        scale: .8,
                        opacity: 0,
                        stagger: .1,
                        duration: .5,
                        ease: "back.out(1.5)"
                    }, "-=0.2"), e.from(".rp-hero__welcome", {
                        y: 14,
                        opacity: 0,
                        duration: .55
                    }, "-=0.15"), e.from(".rp-hero__ornament, .rp-hero__scroll", {
                        y: 14,
                        opacity: 0,
                        stagger: .12,
                        duration: .55
                    }, "-=0.2"), c.Ay.to(".rp-hero__photo", {
                        yPercent: 20,
                        scale: 1.08,
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1.2
                        },
                        ease: "none"
                    }), c.Ay.to(".rp-hero__content", {
                        y: -60,
                        opacity: .3,
                        scrollTrigger: {
                            trigger: l.current,
                            start: "30% top",
                            end: "bottom top",
                            scrub: 1
                        },
                        ease: "none"
                    }), c.Ay.to(".rp-hero__mandala-bg", {
                        rotate: 30,
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 2
                        },
                        ease: "none"
                    })
                }, {
                    scope: l
                }), (0, r.jsxs)("section", {
                    className: "rp-hero rp-section",
                    ref: l,
                    children: [b && (0, r.jsx)(u.default, {
                        src: b,
                        alt: "",
                        width: 1920,
                        height: 2400,
                        sizes: "100vw",
                        quality: 92,
                        className: "rp-hero__photo",
                        priority: !0
                    }), (0, r.jsx)("div", {
                        className: "rp-hero__bg"
                    }), (0, r.jsx)("div", {
                        className: "rp-hero__veil"
                    }), (0, r.jsx)("div", {
                        className: "rp-hero__mandala-bg",
                        children: (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/mandala-bloom.svg",
                            alt: "",
                            width: 600,
                            height: 600,
                            className: "rp-hero__mandala-img"
                        })
                    }), (0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1400,
                        height: 1400,
                        className: "rp-hero__jali"
                    }), (0, r.jsxs)("div", {
                        className: "rp-hero__content rp-container",
                        children: [(0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ganesha-header.png",
                            alt: "Lord Ganesha",
                            width: 80,
                            height: 62,
                            className: "rp-hero__ganesha"
                        }), (0, r.jsx)("div", {
                            className: "rp-hero__line"
                        }), (0, r.jsx)("p", {
                            className: "rp-hero__label rp-font-label",
                            children: "Wedding Celebration"
                        }), (0, r.jsxs)("div", {
                            className: "rp-hero__names".concat(y ? " rp-hero__names--long" : "").concat(f ? " rp-hero__names--col" : ""),
                            children: [(0, r.jsx)("h1", {
                                className: "rp-hero__name rp-font-script",
                                children: w.map((e, n) => (0, r.jsx)("span", {
                                    className: "rp-hero__char",
                                    children: e
                                }, "g-".concat(n)))
                            }), (0, r.jsx)("span", {
                                className: "rp-hero__amp",
                                children: "&"
                            }), (0, r.jsx)("h1", {
                                className: "rp-hero__name rp-font-script",
                                children: N.map((e, n) => (0, r.jsx)("span", {
                                    className: "rp-hero__char",
                                    children: e
                                }, "b-".concat(n)))
                            })]
                        }), (0, r.jsx)("div", {
                            className: "rp-hero__line"
                        }), (0, r.jsxs)("span", {
                            className: "rp-chip rp-hero__chip rp-font-label",
                            children: [j, " \xa0•\xa0 ", x]
                        }), (0, r.jsx)("p", {
                            className: "rp-hero__welcome rp-font-serif",
                            children: "Together with our families, we joyfully invite you to celebrate our union"
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 520,
                            height: 48,
                            className: "rp-hero__ornament"
                        }), (0, r.jsxs)("div", {
                            className: "rp-hero__scroll rp-font-label",
                            children: [(0, r.jsx)("span", {
                                className: "rp-hero__scroll-arrow",
                                children: "↓"
                            }), (0, r.jsx)("span", {
                                children: "Scroll to Explore"
                            })]
                        })]
                    })]
                })
            }

            function g(e) {
                let {
                    label: n = "In Loving Memory & Blessings of",
                    nameFormal: t,
                    relation: s = "Father of the Bride",
                    epitaph: i = "Whose love and guidance light this day",
                    photoSrc: o,
                    photoAlt: l
                } = e, d = (0, a.useRef)(null);
                return (0, p.L)(() => {
                    c.Ay.timeline({
                        scrollTrigger: {
                            trigger: d.current,
                            start: "top 82%",
                            toggleActions: "play none none none"
                        },
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from(".rp-remem__frame", {
                        opacity: 0,
                        scale: .96,
                        duration: 1.1
                    }).from(".rp-remem__photo-wrap", {
                        y: 20,
                        opacity: 0,
                        scale: .92,
                        duration: .9
                    }, "-=0.8").from(".rp-remem__label", {
                        y: 14,
                        opacity: 0,
                        duration: .7
                    }, "-=0.5").from(".rp-remem__name", {
                        y: 16,
                        opacity: 0,
                        duration: .8
                    }, "-=0.55").from(".rp-remem__rule", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .8,
                        ease: "power2.inOut"
                    }, "-=0.55").from(".rp-remem__relation", {
                        y: 10,
                        opacity: 0,
                        duration: .55
                    }, "-=0.5").from(".rp-remem__epitaph", {
                        y: 10,
                        opacity: 0,
                        duration: .65
                    }, "-=0.35")
                }, {
                    scope: d
                }), (0, r.jsx)("section", {
                    ref: d,
                    className: "rp-remem rp-section",
                    "aria-label": "In loving memory",
                    children: (0, r.jsx)("div", {
                        className: "rp-container",
                        children: (0, r.jsxs)("div", {
                            className: "rp-remem__frame",
                            children: [(0, r.jsx)("span", {
                                className: "rp-remem__corner rp-remem__corner--tl",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-remem__corner rp-remem__corner--tr",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-remem__corner rp-remem__corner--bl",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-remem__corner rp-remem__corner--br",
                                "aria-hidden": !0
                            }), o && (0, r.jsx)("div", {
                                className: "rp-remem__photo-wrap",
                                children: (0, r.jsx)("img", {
                                    src: o,
                                    alt: l || t,
                                    className: "rp-remem__photo"
                                })
                            }), (0, r.jsx)(u.default, {
                                src: "/assets/royal-premium/lotus-divider.svg",
                                alt: "",
                                width: 180,
                                height: 28,
                                className: "rp-remem__divider"
                            }), (0, r.jsx)("p", {
                                className: "rp-remem__label rp-font-label",
                                children: n
                            }), (0, r.jsx)("div", {
                                className: "rp-remem__name-stack",
                                children: (0, r.jsx)("h2", {
                                    className: "rp-remem__name rp-font-heading",
                                    children: t
                                })
                            }), (0, r.jsx)("span", {
                                className: "rp-remem__rule",
                                "aria-hidden": !0
                            }), (0, r.jsx)("p", {
                                className: "rp-remem__relation rp-font-label",
                                children: s
                            }), (0, r.jsxs)("p", {
                                className: "rp-remem__epitaph rp-font-serif",
                                children: ["“", i, "”"]
                            })]
                        })
                    })
                })
            }

            function _() {
                var e, n, t, i;
                let o = (0, a.useRef)(null),
                    {
                        coupleDetails: l,
                        slug: d,
                        brideFirst: m
                    } = (0, s.d)(),
                    h = (null == l ? void 0 : l.groomFullName) || (null == l ? void 0 : l.groomFirstName) || "Aarav Sharma",
                    g = (null == l ? void 0 : l.brideFullName) || (null == l ? void 0 : l.brideFirstName) || "Ananya Verma",
                    _ = (null == l || null == (n = l.groomPhoto) || null == (e = n.node) ? void 0 : e.sourceUrl) || "/assets/royal-premium/wp-couple-groom.jpg",
                    v = (null == l || null == (i = l.bridePhoto) || null == (t = i.node) ? void 0 : t.sourceUrl) || "/assets/royal-premium/wp-couple-bride.jpg",
                    y = (null == l ? void 0 : l.groomParents) || "Mr. Rajesh & Mrs. Kavita Sharma",
                    f = (null == l ? void 0 : l.brideParents) || "Mr. Srinivas & Mrs. Lakshmi Rao",
                    x = (null == l ? void 0 : l.groomParentLabel) || "Son of",
                    b = (null == l ? void 0 : l.brideParentLabel) || "Daughter of";
                return ((0, p.L)(() => {
                    var e, n, t, r;
                    c.Ay.from(".rp-couple__heading", {
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 84%",
                            toggleActions: "play none none none"
                        },
                        y: 30,
                        opacity: 0,
                        scale: .92,
                        duration: .9,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-couple__sub", {
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        },
                        y: 18,
                        opacity: 0,
                        duration: .7,
                        delay: .15
                    });
                    let a = null == (e = o.current) ? void 0 : e.querySelector(".rp-couple__card:first-child"),
                        s = null == (n = o.current) ? void 0 : n.querySelector(".rp-couple__card:last-child");
                    a && c.Ay.from(a, {
                        scrollTrigger: {
                            trigger: a,
                            start: "top 88%",
                            toggleActions: "play none none none"
                        },
                        x: -60,
                        opacity: 0,
                        rotation: -3,
                        duration: 1,
                        ease: "power3.out"
                    }), s && c.Ay.from(s, {
                        scrollTrigger: {
                            trigger: s,
                            start: "top 88%",
                            toggleActions: "play none none none"
                        },
                        x: 60,
                        opacity: 0,
                        rotation: 3,
                        duration: 1,
                        ease: "power3.out"
                    });
                    let i = null == (t = o.current) ? void 0 : t.querySelectorAll(".rp-couple__photo");
                    null == i || i.forEach(e => {
                        c.Ay.from(e, {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 90%",
                                toggleActions: "play none none none"
                            },
                            scale: 1.2,
                            duration: 1.2,
                            ease: "power2.out"
                        })
                    });
                    let l = null == (r = o.current) ? void 0 : r.querySelectorAll(".rp-couple__arch");
                    null == l || l.forEach(e => {
                        c.Ay.from(e, {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 90%",
                                toggleActions: "play none none none"
                            },
                            opacity: 0,
                            scale: .85,
                            duration: .9,
                            ease: "power2.out"
                        })
                    }), c.Ay.from(".rp-couple__vow", {
                        scrollTrigger: {
                            trigger: ".rp-couple__vow",
                            start: "top 92%",
                            toggleActions: "play none none none"
                        },
                        y: 20,
                        opacity: 0,
                        duration: .8,
                        ease: "power2.out"
                    })
                }, {
                    scope: o
                }), "aditya-rithika-wedding-invitation" === d || "aditya-rithika-wedding-invitation-2" === d) ? (0, r.jsx)("section", {
                    className: "rp-couple rp-section",
                    ref: o,
                    children: (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 520,
                            height: 44,
                            className: "rp-couple__divider"
                        }), (0, r.jsx)("h2", {
                            className: "rp-couple__heading rp-font-heading",
                            children: "The Couple"
                        }), (0, r.jsx)("p", {
                            className: "rp-couple__sub rp-font-serif",
                            children: "Two families, one timeless celebration."
                        }), (0, r.jsxs)("div", {
                            className: "rp-couple__grid",
                            children: [(0, r.jsxs)("article", {
                                className: "rp-couple__card",
                                children: [(0, r.jsx)("h3", {
                                    className: "rp-couple__name rp-font-heading",
                                    style: {
                                        marginTop: "0.5rem"
                                    },
                                    children: "Aditya Reddy"
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents-label rp-font-label",
                                    children: "Son of"
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents rp-font-serif",
                                    children: "Smt. Pottipally Manjula and Sri. Pottipally Laxma Reddy"
                                })]
                            }), (0, r.jsxs)("article", {
                                className: "rp-couple__card",
                                children: [(0, r.jsx)("h3", {
                                    className: "rp-couple__name rp-font-heading",
                                    style: {
                                        marginTop: "0.5rem"
                                    },
                                    children: "Rithika Reddy"
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents-label rp-font-label",
                                    children: "Daughter of"
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents rp-font-serif",
                                    children: "Smt. Mutyala Hemalatha and Late Sri. Sharath Reddy"
                                })]
                            })]
                        }), (0, r.jsx)("p", {
                            className: "rp-couple__vow rp-font-serif",
                            children: "Bound by Blessings, music, and sacred vows under one sky."
                        })]
                    })
                }) : (0, r.jsx)("section", {
                    className: "rp-couple rp-section",
                    ref: o,
                    children: (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 520,
                            height: 44,
                            className: "rp-couple__divider"
                        }), (0, r.jsx)("h2", {
                            className: "rp-couple__heading rp-font-heading",
                            children: "The Couple"
                        }), (0, r.jsx)("p", {
                            className: "rp-couple__sub rp-font-serif",
                            children: "Two families, many traditions, one timeless celebration."
                        }), (0, r.jsx)("div", {
                            className: "rp-couple__grid",
                            children: [{
                                photo: _,
                                name: h,
                                parentLabel: x,
                                parents: y
                            }, {
                                photo: v,
                                name: g,
                                parentLabel: b,
                                parents: f
                            }].map(e => (0, r.jsxs)("article", {
                                className: "rp-couple__card",
                                children: [(0, r.jsxs)("div", {
                                    className: "rp-couple__photo-wrap",
                                    children: [(0, r.jsx)(u.default, {
                                        src: "/assets/royal-premium/arch-gold.svg",
                                        alt: "",
                                        width: 220,
                                        height: 272,
                                        className: "rp-couple__arch"
                                    }), (0, r.jsx)(u.default, {
                                        src: e.photo,
                                        alt: e.name,
                                        width: 520,
                                        height: 640,
                                        sizes: "(max-width: 480px) 60vw, (max-width: 768px) 40vw, 220px",
                                        quality: 92,
                                        className: "rp-couple__photo"
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "rp-couple__name rp-font-heading",
                                    children: e.name
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents-label rp-font-label",
                                    children: e.parentLabel
                                }), (0, r.jsx)("p", {
                                    className: "rp-couple__parents rp-font-serif",
                                    children: e.parents
                                })]
                            }, e.name))
                        }), (0, r.jsx)("p", {
                            className: "rp-couple__vow rp-font-serif",
                            children: "Bound by blessings, music, and sacred vows under one sky."
                        })]
                    })
                })
            }

            function v(e) {
                let {
                    label: n = "Invited By",
                    parentsName: t,
                    photoSrc: s,
                    photoAlt: i
                } = e, o = (0, a.useRef)(null);
                return (0, p.L)(() => {
                    c.Ay.timeline({
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 82%",
                            toggleActions: "play none none none"
                        },
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from(".rp-invitedby__frame", {
                        opacity: 0,
                        scale: .96,
                        duration: 1
                    }).from(".rp-invitedby__photo-wrap", {
                        y: 24,
                        opacity: 0,
                        scale: .94,
                        duration: .9
                    }, "-=0.75").from(".rp-invitedby__label", {
                        y: 14,
                        opacity: 0,
                        duration: .7
                    }, "-=0.5").from(".rp-invitedby__rule", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .8,
                        ease: "power2.inOut"
                    }, "-=0.5").from(".rp-invitedby__names", {
                        y: 16,
                        opacity: 0,
                        duration: .8
                    }, "-=0.55")
                }, {
                    scope: o
                }), (0, r.jsx)("section", {
                    ref: o,
                    className: "rp-invitedby rp-section",
                    "aria-label": "Invited by",
                    children: (0, r.jsx)("div", {
                        className: "rp-container",
                        children: (0, r.jsxs)("div", {
                            className: "rp-invitedby__frame",
                            children: [(0, r.jsx)("span", {
                                className: "rp-invitedby__corner rp-invitedby__corner--tl",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-invitedby__corner rp-invitedby__corner--tr",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-invitedby__corner rp-invitedby__corner--bl",
                                "aria-hidden": !0
                            }), (0, r.jsx)("span", {
                                className: "rp-invitedby__corner rp-invitedby__corner--br",
                                "aria-hidden": !0
                            }), (0, r.jsx)("div", {
                                className: "rp-invitedby__photo-wrap",
                                children: (0, r.jsx)("img", {
                                    src: s,
                                    alt: i || t,
                                    className: "rp-invitedby__photo",
                                    loading: "lazy",
                                    decoding: "async"
                                })
                            }), (0, r.jsx)(u.default, {
                                src: "/assets/royal-premium/ornate-divider.svg",
                                alt: "",
                                width: 220,
                                height: 24,
                                className: "rp-invitedby__divider"
                            }), (0, r.jsx)("p", {
                                className: "rp-invitedby__label rp-font-label",
                                children: n
                            }), (0, r.jsx)("span", {
                                className: "rp-invitedby__rule",
                                "aria-hidden": !0
                            }), (0, r.jsx)("h3", {
                                className: "rp-invitedby__names rp-font-heading",
                                children: t
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            let y = {
                size: 48
            };

            function f(e) {
                let {
                    size: n = y.size,
                    className: t,
                    style: a,
                    ...s
                } = e;
                return (0, r.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 52 52",
                    width: n,
                    height: n,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: t,
                    style: a,
                    "aria-label": s["aria-label"] || "Haldi ceremony",
                    role: "img",
                    children: [(0, r.jsx)("path", {
                        d: "M16 48 L16 44 C14 43 12 40 12 36 C12 30 15 28 15 28 L15 26 C14 25.5 13.5 25 13.5 24 C13.5 23 14.5 22 16 22 L36 22 C37.5 22 38.5 23 38.5 24 C38.5 25 38 25.5 37 26 L37 28 C37 28 40 30 40 36 C40 40 38 43 36 44 L36 48 Z"
                    }), (0, r.jsx)("path", {
                        d: "M14 22 C14 21 15 20 16 20 L36 20 C37 20 38 21 38 22",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("line", {
                        x1: "16",
                        y1: "48",
                        x2: "36",
                        y2: "48",
                        strokeWidth: "1.8"
                    }), (0, r.jsx)("ellipse", {
                        cx: "26",
                        cy: "16",
                        rx: "4.5",
                        ry: "4",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M24 12.5 C25 11 26 10.5 26 10.5",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M26 10.5 C26 10.5 27 11 28 12.5",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M25.5 12 C26 11 26.5 11 26.5 12",
                        strokeWidth: "1"
                    }), (0, r.jsx)("path", {
                        d: "M22 16 C18 13 14 10 10 6",
                        strokeWidth: "1.3"
                    }), (0, r.jsx)("path", {
                        d: "M10 6 C12 8 11 11 14 12",
                        strokeWidth: "1",
                        fill: "none"
                    }), (0, r.jsx)("path", {
                        d: "M21.5 17 C18 15 15 13 12 10",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M30 16 C34 13 38 10 42 6",
                        strokeWidth: "1.3"
                    }), (0, r.jsx)("path", {
                        d: "M42 6 C40 8 41 11 38 12",
                        strokeWidth: "1",
                        fill: "none"
                    }), (0, r.jsx)("path", {
                        d: "M30.5 17 C34 15 37 13 40 10",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M26 12 L26 4",
                        strokeWidth: "1.3"
                    }), (0, r.jsx)("path", {
                        d: "M26 4 C24 6 25 8 26 8",
                        strokeWidth: "1"
                    }), (0, r.jsx)("path", {
                        d: "M26 4 C28 6 27 8 26 8",
                        strokeWidth: "1"
                    }), (0, r.jsx)("path", {
                        d: "M23 32 L29 32 M26 29 L26 35",
                        strokeWidth: "1",
                        opacity: "0.6"
                    }), (0, r.jsx)("path", {
                        d: "M23 32 C23 30 24 29 26 29",
                        strokeWidth: "0.8",
                        opacity: "0.6"
                    }), (0, r.jsx)("path", {
                        d: "M29 32 C29 34 28 35 26 35",
                        strokeWidth: "0.8",
                        opacity: "0.6"
                    }), (0, r.jsx)("path", {
                        d: "M14 38 C18 39 22 39.5 26 39.5 C30 39.5 34 39 38 38",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M13 41 C17 42 22 42.5 26 42.5 C30 42.5 35 42 39 41",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    })]
                })
            }

            function x(e) {
                let {
                    size: n = y.size,
                    className: t,
                    style: a,
                    ...s
                } = e;
                return (0, r.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 52 52",
                    width: n,
                    height: n,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: t,
                    style: a,
                    "aria-label": s["aria-label"] || "Wedding ceremony",
                    role: "img",
                    children: [(0, r.jsx)("path", {
                        d: "M10 48 L14 36 L38 36 L42 48 Z",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("line", {
                        x1: "8",
                        y1: "48",
                        x2: "44",
                        y2: "48",
                        strokeWidth: "2"
                    }), (0, r.jsx)("line", {
                        x1: "16",
                        y1: "40",
                        x2: "36",
                        y2: "40",
                        strokeWidth: "1",
                        opacity: "0.5"
                    }), (0, r.jsx)("line", {
                        x1: "12",
                        y1: "44",
                        x2: "40",
                        y2: "44",
                        strokeWidth: "0.8",
                        opacity: "0.4"
                    }), (0, r.jsx)("line", {
                        x1: "22",
                        y1: "44",
                        x2: "21",
                        y2: "48",
                        strokeWidth: "0.8",
                        opacity: "0.4"
                    }), (0, r.jsx)("line", {
                        x1: "30",
                        y1: "44",
                        x2: "31",
                        y2: "48",
                        strokeWidth: "0.8",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M26 34 C26 34 20 26 20 22 C20 16 23 12 26 8 C29 12 32 16 32 22 C32 26 26 34 26 34 Z",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M26 34 C26 34 23 28 23 25 C23 21 25 17 26 14 C27 17 29 21 29 25 C29 28 26 34 26 34 Z",
                        strokeWidth: "1",
                        opacity: "0.7"
                    }), (0, r.jsx)("path", {
                        d: "M26 33 C26 33 24.5 30 24.5 28 C24.5 26 25.5 23 26 21 C26.5 23 27.5 26 27.5 28 C27.5 30 26 33 26 33 Z",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "22",
                        cy: "10",
                        r: "0.8",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.6"
                    }), (0, r.jsx)("circle", {
                        cx: "30",
                        cy: "7",
                        r: "0.7",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "5",
                        r: "0.6",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "28",
                        cy: "3",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.3"
                    }), (0, r.jsx)("circle", {
                        cx: "33",
                        cy: "11",
                        r: "0.6",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "19",
                        cy: "8",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M22 6 C21 4 22 2 24 1",
                        strokeWidth: "0.8",
                        opacity: "0.3"
                    }), (0, r.jsx)("path", {
                        d: "M30 4 C31 2 30 1 28 0.5",
                        strokeWidth: "0.8",
                        opacity: "0.3"
                    }), (0, r.jsx)("path", {
                        d: "M12 36 C12 34 14 34 14 36",
                        strokeWidth: "1",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M38 36 C38 34 40 34 40 36",
                        strokeWidth: "1",
                        opacity: "0.5"
                    })]
                })
            }

            function b(e) {
                let {
                    size: n = y.size,
                    className: t,
                    style: a,
                    ...s
                } = e;
                return (0, r.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 52 52",
                    width: n,
                    height: n,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: t,
                    style: a,
                    "aria-label": s["aria-label"] || "Reception ceremony",
                    role: "img",
                    children: [(0, r.jsx)("line", {
                        x1: "8",
                        y1: "14",
                        x2: "8",
                        y2: "48",
                        strokeWidth: "2"
                    }), (0, r.jsx)("line", {
                        x1: "44",
                        y1: "14",
                        x2: "44",
                        y2: "48",
                        strokeWidth: "2"
                    }), (0, r.jsx)("rect", {
                        x: "5",
                        y: "46",
                        width: "6",
                        height: "3",
                        rx: "0.5",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("rect", {
                        x: "41",
                        y: "46",
                        width: "6",
                        height: "3",
                        rx: "0.5",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M6 14 C6 14 10 6 26 4 C42 6 46 14 46 14",
                        strokeWidth: "1.8"
                    }), (0, r.jsx)("path", {
                        d: "M8 14 C10 17 13 17 15 14 C17 17 20 17 22 14 C24 17 27 17 29 14 C31 17 34 17 36 14 C38 17 41 17 43 14",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("path", {
                        d: "M24 4 C24 2 25 1 26 1 C27 1 28 2 28 4",
                        strokeWidth: "1.2"
                    }), (0, r.jsx)("circle", {
                        cx: "26",
                        cy: "1",
                        r: "1",
                        fill: "currentColor",
                        stroke: "none"
                    }), (0, r.jsx)("path", {
                        d: "M8 14 C6 14 4 16 4 20 C4 24 6 28 6 32",
                        strokeWidth: "1.2",
                        opacity: "0.6"
                    }), (0, r.jsx)("path", {
                        d: "M10 16 C8 18 7 22 7 26",
                        strokeWidth: "1",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M44 14 C46 14 48 16 48 20 C48 24 46 28 46 32",
                        strokeWidth: "1.2",
                        opacity: "0.6"
                    }), (0, r.jsx)("path", {
                        d: "M42 16 C44 18 45 22 45 26",
                        strokeWidth: "1",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M4 48 L48 48",
                        strokeWidth: "2"
                    }), (0, r.jsx)("path", {
                        d: "M6 46 L46 46",
                        strokeWidth: "1",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M14 14 L14 22",
                        strokeWidth: "0.8",
                        strokeDasharray: "1.5 1.5",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M20 13 L20 20",
                        strokeWidth: "0.8",
                        strokeDasharray: "1.5 1.5",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M26 12 L26 19",
                        strokeWidth: "0.8",
                        strokeDasharray: "1.5 1.5",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M32 13 L32 20",
                        strokeWidth: "0.8",
                        strokeDasharray: "1.5 1.5",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M38 14 L38 22",
                        strokeWidth: "0.8",
                        strokeDasharray: "1.5 1.5",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "22",
                        cy: "32",
                        r: "2",
                        strokeWidth: "1"
                    }), (0, r.jsx)("path", {
                        d: "M22 34 L22 42 M18 42 C19 38 22 37 22 37 M22 37 C22 37 25 38 26 42",
                        strokeWidth: "1"
                    }), (0, r.jsx)("circle", {
                        cx: "32",
                        cy: "32",
                        r: "2",
                        strokeWidth: "1"
                    }), (0, r.jsx)("path", {
                        d: "M32 34 L32 42 M28 42 C29 38 32 37 32 37 M32 37 C32 37 35 38 36 42",
                        strokeWidth: "1"
                    })]
                })
            }

            function j(e) {
                let {
                    size: n = y.size,
                    className: t,
                    style: a,
                    ...s
                } = e;
                return (0, r.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 52 52",
                    width: n,
                    height: n,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: t,
                    style: a,
                    "aria-label": s["aria-label"] || "Engagement ceremony",
                    role: "img",
                    children: [(0, r.jsx)("ellipse", {
                        cx: "20",
                        cy: "28",
                        rx: "12",
                        ry: "14",
                        strokeWidth: "1.8",
                        transform: "rotate(-15 20 28)"
                    }), (0, r.jsx)("ellipse", {
                        cx: "20",
                        cy: "28",
                        rx: "9.5",
                        ry: "11.5",
                        strokeWidth: "0.8",
                        opacity: "0.4",
                        transform: "rotate(-15 20 28)"
                    }), (0, r.jsx)("ellipse", {
                        cx: "32",
                        cy: "28",
                        rx: "12",
                        ry: "14",
                        strokeWidth: "1.8",
                        transform: "rotate(15 32 28)"
                    }), (0, r.jsx)("ellipse", {
                        cx: "32",
                        cy: "32",
                        rx: "9.5",
                        ry: "11.5",
                        strokeWidth: "0.8",
                        opacity: "0.4",
                        transform: "rotate(15 32 28)"
                    }), (0, r.jsx)("path", {
                        d: "M14 15 L17 12 L20 11 L23 12 L26 15 L20 19 Z",
                        strokeWidth: "1.2",
                        fill: "none"
                    }), (0, r.jsx)("line", {
                        x1: "17",
                        y1: "12",
                        x2: "19",
                        y2: "16",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("line", {
                        x1: "20",
                        y1: "11",
                        x2: "20",
                        y2: "16",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("line", {
                        x1: "23",
                        y1: "12",
                        x2: "21",
                        y2: "16",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("line", {
                        x1: "14",
                        y1: "15",
                        x2: "26",
                        y2: "15",
                        strokeWidth: "0.8",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "12",
                        cy: "10",
                        r: "0.6",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.5"
                    }), (0, r.jsx)("path", {
                        d: "M11 10 L13 10 M12 9 L12 11",
                        strokeWidth: "0.6",
                        opacity: "0.5"
                    }), (0, r.jsx)("circle", {
                        cx: "27",
                        cy: "9",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("path", {
                        d: "M26 9 L28 9 M27 8 L27 10",
                        strokeWidth: "0.6",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "10",
                        cy: "24",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "9",
                        cy: "28",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "10",
                        cy: "32",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "43",
                        cy: "24",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "44",
                        cy: "28",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    }), (0, r.jsx)("circle", {
                        cx: "43",
                        cy: "32",
                        r: "0.5",
                        fill: "currentColor",
                        stroke: "none",
                        opacity: "0.4"
                    })]
                })
            }
            var w = t(96044);
            c.Ay.registerPlugin(d.u);
            let N = {
                haldi: {
                    icon: f,
                    label: "Purity & Joy",
                    description: "A joyful turmeric ceremony with blessings from elders and playful family rituals."
                },
                mehndi: {
                    icon: function(e) {
                        let {
                            size: n = y.size,
                            className: t,
                            style: a,
                            ...s
                        } = e;
                        return (0, r.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 52 52",
                            width: n,
                            height: n,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: t,
                            style: a,
                            "aria-label": s["aria-label"] || "Mehndi ceremony",
                            role: "img",
                            children: [(0, r.jsx)("path", {
                                d: "M20 48 C18 48 14 46 14 42 L14 30 C14 28 13 27 12 26 L10 24 C8.5 22.5 8.5 20 10 18.5 C11.5 17 13 17.5 14 18.5 L16 20.5 L16 14 C16 12 17 10.5 19 10.5 C20.5 10.5 21.5 11.5 22 13 L22 9 C22 7 23 5.5 25 5.5 C27 5.5 28 7 28 9 L28 12 C28.5 10.5 29.5 9.5 31 9.5 C33 9.5 34 11 34 13 L34 16 C34.5 14.5 35.5 13.5 37 13.5 C39 13.5 40 15 40 17 L40 30 C40 38 36 44 32 46 C30 47 28 48 26 48 Z"
                            }), (0, r.jsx)("path", {
                                d: "M24 22 C24 20 25.5 18 27.5 18 C29.5 18 31 20 31 22 C31 25 28 27 25 27 C23 27 22 25.5 22 24",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("circle", {
                                cx: "27",
                                cy: "22",
                                r: "1",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "19",
                                cy: "8",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "25",
                                cy: "4",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "31",
                                cy: "7.5",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "37",
                                cy: "11.5",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("line", {
                                x1: "19",
                                y1: "13",
                                x2: "19",
                                y2: "15",
                                strokeWidth: "1"
                            }), (0, r.jsx)("line", {
                                x1: "25",
                                y1: "8",
                                x2: "25",
                                y2: "10",
                                strokeWidth: "1"
                            }), (0, r.jsx)("line", {
                                x1: "31",
                                y1: "11.5",
                                x2: "31",
                                y2: "13.5",
                                strokeWidth: "1"
                            }), (0, r.jsx)("line", {
                                x1: "37",
                                y1: "16",
                                x2: "37",
                                y2: "18",
                                strokeWidth: "1"
                            }), (0, r.jsx)("line", {
                                x1: "17",
                                y1: "40",
                                x2: "35",
                                y2: "40",
                                strokeWidth: "1"
                            }), (0, r.jsx)("line", {
                                x1: "16",
                                y1: "42",
                                x2: "34",
                                y2: "42",
                                strokeWidth: "1"
                            }), (0, r.jsx)("path", {
                                d: "M21 30 C22 28 24 28 25 30",
                                strokeWidth: "1",
                                fill: "none"
                            }), (0, r.jsx)("path", {
                                d: "M28 32 C29 30 31 30 32 32",
                                strokeWidth: "1",
                                fill: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "27",
                                cy: "35",
                                r: "1.2",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M23 35 C23 33 25 32 26 34",
                                strokeWidth: "1"
                            })]
                        })
                    },
                    label: "Art & Tradition",
                    description: "Intricate henna, dhol beats, and colorful outfits that bring both families together."
                },
                sangeet: {
                    icon: function(e) {
                        let {
                            size: n = y.size,
                            className: t,
                            style: a,
                            ...s
                        } = e;
                        return (0, r.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 52 52",
                            width: n,
                            height: n,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: t,
                            style: a,
                            "aria-label": s["aria-label"] || "Sangeet ceremony",
                            role: "img",
                            children: [(0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "18",
                                rx: "9",
                                ry: "4.5"
                            }), (0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "38",
                                rx: "9",
                                ry: "4.5"
                            }), (0, r.jsx)("line", {
                                x1: "17",
                                y1: "18",
                                x2: "17",
                                y2: "38"
                            }), (0, r.jsx)("line", {
                                x1: "35",
                                y1: "18",
                                x2: "35",
                                y2: "38"
                            }), (0, r.jsx)("path", {
                                d: "M18.5 19 L33.5 37",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M21 19.5 L35 35",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M24 20 L35 30",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M33.5 19 L18.5 37",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M31 19.5 L17 35",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M28 20 L17 30",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "28",
                                rx: "9.3",
                                ry: "2.5",
                                strokeWidth: "1",
                                strokeDasharray: "2 2"
                            }), (0, r.jsx)("path", {
                                d: "M19 16 C16 12 12 10 10 8 C8 6 9 4 11 4 L14 5",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M33 16 C36 12 40 10 42 8 C44 6 43 4 41 4 L38 5",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M8 42 L18 32",
                                strokeWidth: "2"
                            }), (0, r.jsx)("circle", {
                                cx: "7",
                                cy: "43",
                                r: "2",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M44 42 L34 32",
                                strokeWidth: "2"
                            }), (0, r.jsx)("circle", {
                                cx: "45",
                                cy: "43",
                                r: "2",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M4 26 C3 24 3 22 4 20",
                                strokeWidth: "1",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M48 26 C49 24 49 22 48 20",
                                strokeWidth: "1",
                                opacity: "0.5"
                            })]
                        })
                    },
                    label: "Music & Dance",
                    description: "An evening of performances, laughter, and stories celebrating both families."
                },
                wedding: {
                    icon: x,
                    label: "Sacred Vows",
                    description: "Sacred mantras, varmala, and saat phere — the beginning of a new journey."
                },
                reception: {
                    icon: b,
                    label: "Grand Celebration",
                    description: "A grand evening of dining, dancing, and celebrating the newlyweds."
                },
                baraat: {
                    icon: function(e) {
                        let {
                            size: n = y.size,
                            className: t,
                            style: a,
                            ...s
                        } = e;
                        return (0, r.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 52 52",
                            width: n,
                            height: n,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: t,
                            style: a,
                            "aria-label": s["aria-label"] || "Baraat procession",
                            role: "img",
                            children: [(0, r.jsx)("path", {
                                d: "M14 30 C14 26 16 24 20 24 L34 24 C38 24 40 26 40 30 C40 34 38 36 34 36 L20 36 C16 36 14 34 14 30 Z",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M34 24 C36 20 37 16 36 12 C35 10 33 9 31 10 C29 11 28 13 28 15",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M33 10 C33 7 35 6 36 8",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("circle", {
                                cx: "32",
                                cy: "12",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M29 14 C28 15 27 14.5 28 13",
                                strokeWidth: "1"
                            }), (0, r.jsx)("circle", {
                                cx: "29",
                                cy: "13.5",
                                r: "0.5",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M30 11 C28 12 27 14 26 16 C25 18 24 22 24 24",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("path", {
                                d: "M18 24 L18 20 C20 18 24 17 28 18 L34 20 L36 24",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M18 36 L18 40",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M22 36 L22 39",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M26 36 L26 40",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M30 36 L30 39",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M34 36 L34 40",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M20 19.5 C22 18.5 24 18 26 18.5",
                                strokeWidth: "0.8",
                                opacity: "0.5"
                            }), (0, r.jsx)("circle", {
                                cx: "24",
                                cy: "21",
                                r: "1",
                                strokeWidth: "0.8",
                                opacity: "0.5"
                            }), (0, r.jsx)("circle", {
                                cx: "30",
                                cy: "21",
                                r: "1",
                                strokeWidth: "0.8",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M18 36 L16 46 L18 46",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M22 36 L21 46 L23 46",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M32 36 L31 46 L33 46",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M36 36 L37 46 L35 46",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("line", {
                                x1: "15",
                                y1: "46",
                                x2: "19",
                                y2: "46",
                                strokeWidth: "2"
                            }), (0, r.jsx)("line", {
                                x1: "20",
                                y1: "46",
                                x2: "24",
                                y2: "46",
                                strokeWidth: "2"
                            }), (0, r.jsx)("line", {
                                x1: "30",
                                y1: "46",
                                x2: "34",
                                y2: "46",
                                strokeWidth: "2"
                            }), (0, r.jsx)("line", {
                                x1: "34",
                                y1: "46",
                                x2: "38",
                                y2: "46",
                                strokeWidth: "2"
                            }), (0, r.jsx)("path", {
                                d: "M14 28 C10 30 8 34 9 38 C10 40 11 39 11 37",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M14 29 C11 31 10 34 10 36",
                                strokeWidth: "1",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M35 8 C36 5 38 3 40 2",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M34 9 C34 6 35 4 37 3",
                                strokeWidth: "1"
                            }), (0, r.jsx)("path", {
                                d: "M40 2 C41 3 40 4 39 4",
                                strokeWidth: "1",
                                fill: "none"
                            }), (0, r.jsx)("line", {
                                x1: "4",
                                y1: "48",
                                x2: "48",
                                y2: "48",
                                strokeWidth: "1",
                                opacity: "0.3"
                            })]
                        })
                    },
                    label: "The Procession",
                    description: "The groom's joyful procession with dhol, dancing, and a grand arrival."
                },
                engagement: {
                    icon: j,
                    label: "Ring Ceremony",
                    description: "The exchange of rings, marking the promise of a beautiful journey ahead."
                },
                ganesh_puja: {
                    icon: function(e) {
                        let {
                            size: n = y.size,
                            className: t,
                            style: a,
                            ...s
                        } = e;
                        return (0, r.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 52 52",
                            width: n,
                            height: n,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: t,
                            style: a,
                            "aria-label": s["aria-label"] || "Ganesh Puja",
                            role: "img",
                            children: [(0, r.jsx)("path", {
                                d: "M16 22 C16 14 20 8 26 8 C32 8 36 14 36 22 C36 28 33 32 26 32 C19 32 16 28 16 22 Z",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M16 18 C12 16 10 18 10 22 C10 26 13 28 16 26",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M36 18 C40 16 42 18 42 22 C42 26 39 28 36 26",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M26 24 C26 28 24 32 22 36 C20 40 18 42 16 42 C14 42 14 40 16 38",
                                strokeWidth: "1.8"
                            }), (0, r.jsx)("circle", {
                                cx: "16",
                                cy: "38",
                                r: "2.5",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M14.5 37 C15.5 36 16.5 36 17.5 37",
                                strokeWidth: "0.8"
                            }), (0, r.jsx)("ellipse", {
                                cx: "22",
                                cy: "18",
                                rx: "1.5",
                                ry: "1",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("ellipse", {
                                cx: "30",
                                cy: "18",
                                rx: "1.5",
                                ry: "1",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M25 13 L26 11 L27 13",
                                strokeWidth: "1",
                                fill: "none"
                            }), (0, r.jsx)("circle", {
                                cx: "26",
                                cy: "14",
                                r: "0.8",
                                fill: "currentColor",
                                stroke: "none"
                            }), (0, r.jsx)("path", {
                                d: "M19 10 C19 6 22 3 26 2 C30 3 33 6 33 10",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M21 8 L22 4 L24 7 L26 2 L28 7 L30 4 L31 8",
                                strokeWidth: "1",
                                opacity: "0.7"
                            }), (0, r.jsx)("circle", {
                                cx: "26",
                                cy: "4",
                                r: "1",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M23 24 C22 27 23 28 24 27",
                                strokeWidth: "1.2",
                                fill: "none"
                            }), (0, r.jsx)("path", {
                                d: "M29 24 C30 27 29 28 28 27",
                                strokeWidth: "1.2",
                                fill: "none"
                            }), (0, r.jsx)("path", {
                                d: "M20 32 C18 36 16 40 14 44",
                                strokeWidth: "1.2",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M32 32 C34 36 36 40 38 44",
                                strokeWidth: "1.2",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M14 44 C14 48 20 50 26 50 C32 50 38 48 38 44",
                                strokeWidth: "1.3"
                            }), (0, r.jsx)("path", {
                                d: "M18 46 C22 47.5 30 47.5 34 46",
                                strokeWidth: "0.8",
                                opacity: "0.4"
                            }), (0, r.jsx)("path", {
                                d: "M16 32 C12 30 8 28 6 30",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M6 28 L6 34",
                                strokeWidth: "1.5"
                            }), (0, r.jsx)("path", {
                                d: "M4 28 C4 26 6 26 8 28",
                                strokeWidth: "1",
                                fill: "none"
                            }), (0, r.jsx)("path", {
                                d: "M36 32 C40 30 44 28 46 30",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M46 28 C44 26 46 24 48 26",
                                strokeWidth: "1"
                            }), (0, r.jsx)("path", {
                                d: "M46 28 C48 26 50 28 48 30",
                                strokeWidth: "1"
                            }), (0, r.jsx)("circle", {
                                cx: "47",
                                cy: "28",
                                r: "0.5",
                                fill: "currentColor",
                                stroke: "none"
                            })]
                        })
                    },
                    label: "Auspicious Beginning",
                    description: "Seeking blessings from Lord Ganesha for a smooth and sacred celebration."
                },
                muhurtham: {
                    icon: x,
                    label: "Sacred Muhurtham",
                    description: "The auspicious wedding ceremony performed at the divine hour."
                },
                vidaai: {
                    icon: function(e) {
                        let {
                            size: n = y.size,
                            className: t,
                            style: a,
                            ...s
                        } = e;
                        return (0, r.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 52 52",
                            width: n,
                            height: n,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: t,
                            style: a,
                            "aria-label": s["aria-label"] || "Vidaai ceremony",
                            role: "img",
                            children: [(0, r.jsx)("path", {
                                d: "M10 38 C8 36 6 34 6 30 C6 28 7 26 9 26 L14 26 C16 26 17 28 17 30 L17 34",
                                strokeWidth: "1.4"
                            }), (0, r.jsx)("path", {
                                d: "M9 26 C8 24 8 22 9 21",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M11 26 C10.5 23 10.5 21 11.5 19.5",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M13 26 C12.5 23 13 20 14 18.5",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M15 26 C15 23.5 15.5 21.5 16.5 20",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M6 30 C4 29 3 27 4 25",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M42 38 C44 36 46 34 46 30 C46 28 45 26 43 26 L38 26 C36 26 35 28 35 30 L35 34",
                                strokeWidth: "1.4"
                            }), (0, r.jsx)("path", {
                                d: "M43 26 C44 24 44 22 43 21",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M41 26 C41.5 23 41.5 21 40.5 19.5",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M39 26 C39.5 23 39 20 38 18.5",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M37 26 C37 23.5 36.5 21.5 35.5 20",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M46 30 C48 29 49 27 48 25",
                                strokeWidth: "1.2"
                            }), (0, r.jsx)("path", {
                                d: "M8 38 C8 39 9 40 11 40",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M8 40 C8 41 9 42 11 42",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M44 38 C44 39 43 40 41 40",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("path", {
                                d: "M44 40 C44 41 43 42 41 42",
                                strokeWidth: "1",
                                opacity: "0.6"
                            }), (0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "14",
                                rx: "1.2",
                                ry: "2",
                                transform: "rotate(-20 26 14)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.7"
                            }), (0, r.jsx)("ellipse", {
                                cx: "22",
                                cy: "10",
                                rx: "1",
                                ry: "1.8",
                                transform: "rotate(15 22 10)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.6"
                            }), (0, r.jsx)("ellipse", {
                                cx: "30",
                                cy: "8",
                                rx: "1",
                                ry: "1.8",
                                transform: "rotate(-30 30 8)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.55"
                            }), (0, r.jsx)("ellipse", {
                                cx: "18",
                                cy: "6",
                                rx: "0.9",
                                ry: "1.6",
                                transform: "rotate(25 18 6)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.5"
                            }), (0, r.jsx)("ellipse", {
                                cx: "34",
                                cy: "12",
                                rx: "1",
                                ry: "1.8",
                                transform: "rotate(-10 34 12)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.65"
                            }), (0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "4",
                                rx: "0.8",
                                ry: "1.5",
                                transform: "rotate(5 26 4)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.4"
                            }), (0, r.jsx)("ellipse", {
                                cx: "20",
                                cy: "16",
                                rx: "1.1",
                                ry: "1.9",
                                transform: "rotate(-15 20 16)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.7"
                            }), (0, r.jsx)("ellipse", {
                                cx: "32",
                                cy: "16",
                                rx: "1.1",
                                ry: "1.9",
                                transform: "rotate(20 32 16)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.7"
                            }), (0, r.jsx)("ellipse", {
                                cx: "16",
                                cy: "3",
                                rx: "0.7",
                                ry: "1.3",
                                transform: "rotate(30 16 3)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.35"
                            }), (0, r.jsx)("ellipse", {
                                cx: "36",
                                cy: "5",
                                rx: "0.8",
                                ry: "1.4",
                                transform: "rotate(-25 36 5)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.4"
                            }), (0, r.jsx)("ellipse", {
                                cx: "24",
                                cy: "7",
                                rx: "0.9",
                                ry: "1.5",
                                transform: "rotate(10 24 7)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.5"
                            }), (0, r.jsx)("ellipse", {
                                cx: "29",
                                cy: "2",
                                rx: "0.7",
                                ry: "1.2",
                                transform: "rotate(-5 29 2)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.3"
                            }), (0, r.jsx)("ellipse", {
                                cx: "17",
                                cy: "12",
                                rx: "1",
                                ry: "1.7",
                                transform: "rotate(35 17 12)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.6"
                            }), (0, r.jsx)("ellipse", {
                                cx: "35",
                                cy: "10",
                                rx: "0.9",
                                ry: "1.6",
                                transform: "rotate(-20 35 10)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.55"
                            }), (0, r.jsx)("ellipse", {
                                cx: "22",
                                cy: "20",
                                rx: "1",
                                ry: "1.7",
                                transform: "rotate(10 22 20)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.75"
                            }), (0, r.jsx)("ellipse", {
                                cx: "30",
                                cy: "20",
                                rx: "1",
                                ry: "1.7",
                                transform: "rotate(-10 30 20)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.75"
                            }), (0, r.jsx)("ellipse", {
                                cx: "26",
                                cy: "22",
                                rx: "1.1",
                                ry: "1.8",
                                transform: "rotate(0 26 22)",
                                fill: "currentColor",
                                stroke: "none",
                                opacity: "0.8"
                            }), (0, r.jsx)("path", {
                                d: "M17 34 C17 36 15 38 13 40",
                                strokeWidth: "1.2",
                                opacity: "0.5"
                            }), (0, r.jsx)("path", {
                                d: "M35 34 C35 36 37 38 39 40",
                                strokeWidth: "1.2",
                                opacity: "0.5"
                            })]
                        })
                    },
                    label: "Farewell Blessings",
                    description: "An emotional farewell as the bride begins her new journey with blessings."
                },
                tilak: {
                    icon: f,
                    label: "Tilak Ceremony",
                    description: "The formal welcome of the groom by the bride's family."
                },
                welcome_lunch: {
                    icon: b,
                    label: "Welcome Feast",
                    description: "A warm gathering with a feast to welcome both families together."
                },
                welcome_dinner: {
                    icon: b,
                    label: "Welcome Dinner",
                    description: "An intimate dinner bringing both families together before the celebrations."
                },
                cocktail: {
                    icon: b,
                    label: "Cocktail Evening",
                    description: "A glamorous evening of cocktails, music, and celebration."
                },
                pheras: {
                    icon: x,
                    label: "Saat Phere",
                    description: "Seven sacred rounds around the holy fire, each vow a promise for life."
                },
                roka: {
                    icon: j,
                    label: "Roka Ceremony",
                    description: "The first formal agreement between both families, sealing the bond."
                },
                church: {
                    icon: x,
                    label: "Church Ceremony",
                    description: "A sacred ceremony blessed in the house of God."
                },
                other: {
                    icon: w.A,
                    label: "Celebration",
                    description: ""
                }
            };

            function k() {
                let e = (0, a.useRef)(null),
                    {
                        events: n,
                        weddingDetails: t,
                        slug: i
                    } = (0, s.d)(),
                    o = "aditya-rithika-wedding-invitation" === i || "aditya-rithika-wedding-invitation-2" === i,
                    l = (0, m.xm)(n),
                    d = l.length ? l : [{
                        name: "Mehndi & Welcome Lunch",
                        date: "Thursday, November 19, 2026",
                        time: "11:00 AM",
                        venue: "The Imperial Courtyard, New Delhi",
                        mapLink: "https://maps.google.com/?q=The+Imperial+Courtyard+Delhi",
                        type: "mehndi",
                        dressCode: !1,
                        dressCodeText: ""
                    }, {
                        name: "Sangeet Night",
                        date: "Friday, November 20, 2026",
                        time: "7:00 PM",
                        venue: "Amber Ballroom, New Delhi",
                        mapLink: "https://maps.google.com/?q=Amber+Ballroom+Delhi",
                        type: "sangeet",
                        dressCode: !1,
                        dressCodeText: ""
                    }, {
                        name: "Wedding Ceremony",
                        date: "Saturday, November 21, 2026",
                        time: "7:30 PM",
                        venue: "The Imperial Courtyard, New Delhi",
                        mapLink: "https://maps.google.com/?q=The+Imperial+Courtyard+Delhi",
                        type: "wedding",
                        dressCode: !1,
                        dressCodeText: ""
                    }, {
                        name: "Reception",
                        date: "Sunday, November 22, 2026",
                        time: "7:00 PM",
                        venue: "Regal Pavilion, New Delhi",
                        mapLink: "https://maps.google.com/?q=Regal+Pavilion+Delhi",
                        type: "reception",
                        dressCode: !1,
                        dressCodeText: ""
                    }];
                return (0, p.L)(() => {
                    var n, t;
                    c.Ay.from(".rp-events__title", {
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        },
                        y: 30,
                        opacity: 0,
                        duration: .8,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-events__subtitle", {
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 82%",
                            toggleActions: "play none none none"
                        },
                        y: 20,
                        opacity: 0,
                        duration: .7,
                        delay: .15,
                        ease: "power2.out"
                    });
                    let r = null == (n = e.current) ? void 0 : n.querySelectorAll(".rp-events__card");
                    null == r || r.forEach((e, n) => {
                        c.Ay.from(e, {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 90%",
                                toggleActions: "play none none none"
                            },
                            x: n % 2 == 0 ? -40 : 40,
                            y: 30,
                            opacity: 0,
                            rotation: n % 2 == 0 ? -2 : 2,
                            duration: .85,
                            ease: "power3.out"
                        })
                    });
                    let a = null == (t = e.current) ? void 0 : t.querySelectorAll(".rp-events__icon-wrap");
                    null == a || a.forEach(e => {
                        c.Ay.from(e, {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 92%",
                                toggleActions: "play none none none"
                            },
                            scale: 0,
                            rotation: -180,
                            duration: .7,
                            ease: "back.out(1.8)"
                        })
                    })
                }, {
                    scope: e
                }), (0, r.jsxs)("section", {
                    className: "rp-events rp-section",
                    ref: e,
                    children: [(0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/ext-couple-hero.jpg",
                        alt: "",
                        width: 1600,
                        height: 1100,
                        className: "rp-events__photo"
                    }), (0, r.jsx)("div", {
                        className: "rp-events__veil"
                    }), (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-events__pretitle rp-font-label",
                            children: o ? "The Celebrations" : "Wedding Events"
                        }), (0, r.jsx)("h2", {
                            className: "rp-events__title rp-font-heading",
                            children: o ? "Join Us in Our Joy" : "Celebration Schedule"
                        }), (0, r.jsx)("p", {
                            className: "rp-events__subtitle rp-font-serif",
                            children: "Every ritual, every moment — beautifully planned for family and friends."
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/lotus-divider.svg",
                            alt: "",
                            width: 760,
                            height: 88,
                            className: "rp-divider"
                        }), (0, r.jsx)("div", {
                            className: "rp-events__grid",
                            children: d.map((e, n) => {
                                let t = N[function(e, n) {
                                        if (n && "other" !== n && N[n]) return n;
                                        let t = e.toLowerCase();
                                        return /haldi|turmeric|ubtan|pithi/.test(t) ? "haldi" : /mehnd?i|henna|heena/.test(t) ? "mehndi" : /sangeet|sangeeth|music|dance/.test(t) ? "sangeet" : /baraat|barat|jaimala|jai ?mala/.test(t) ? "baraat" : /engag|ring|sagai|sagaai/.test(t) ? "engagement" : /ganesh|ganpati|puja|pooja/.test(t) ? "ganesh_puja" : /muhurt|muhurat/.test(t) ? "muhurtham" : /vidaa?i|bidaa?i/.test(t) ? "vidaai" : /tilak|tikka/.test(t) ? "tilak" : /cocktail|party/.test(t) ? "cocktail" : /phera|phere|agni/.test(t) ? "pheras" : /roka|rokaa/.test(t) ? "roka" : /church|chapel|christian/.test(t) ? "church" : /lunch|brunch/.test(t) ? "welcome_lunch" : /dinner|feast/.test(t) ? "welcome_dinner" : /reception|walima/.test(t) ? "reception" : /wedding|vivah|shaadi|nikah|marriage/.test(t) ? "wedding" : n || "other"
                                    }(e.name, e.type || "other")] || N.other,
                                    a = t.icon;
                                return (0, r.jsxs)("article", {
                                    className: "rp-events__card",
                                    children: [(0, r.jsxs)("div", {
                                        className: "rp-events__card-header",
                                        children: [(0, r.jsx)("div", {
                                            className: "rp-events__icon-wrap",
                                            children: (0, r.jsx)(a, {
                                                size: 30,
                                                className: "rp-events__icon"
                                            })
                                        }), (0, r.jsx)("p", {
                                            className: "rp-events__badge rp-font-label",
                                            children: t.label
                                        })]
                                    }), (0, r.jsx)("h3", {
                                        className: "rp-events__name rp-font-heading",
                                        children: e.name
                                    }), t.description && (0, r.jsx)("p", {
                                        className: "rp-events__ritual-desc rp-font-serif",
                                        children: t.description
                                    }), (e.date || e.time) && (0, r.jsx)("p", {
                                        className: "rp-events__meta rp-font-ui",
                                        children: [e.date, e.time].filter(Boolean).join(" \xb7 ")
                                    }), e.venue && (0, r.jsx)("p", {
                                        className: "rp-events__venue rp-font-ui",
                                        children: e.venue
                                    }), e.dressCode && e.dressCodeText && (o && e.name.toLowerCase().includes("mehndi") ? (0, r.jsxs)(r.Fragment, {
                                        children: [(0, r.jsx)("p", {
                                            className: "rp-events__dress-code rp-font-label",
                                            children: "Mehndi Dress Code: Festive Attire"
                                        }), (0, r.jsx)("p", {
                                            className: "rp-events__dress-code rp-font-label",
                                            children: "DJ Night Dress Code: Glam Partywear"
                                        })]
                                    }) : (0, r.jsxs)("p", {
                                        className: "rp-events__dress-code rp-font-label",
                                        children: ["Dress Code: ", e.dressCodeText]
                                    })), e.mapLink && (0, r.jsx)("a", {
                                        href: e.mapLink,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "rp-events__link rp-font-label",
                                        children: "Get Directions →"
                                    })]
                                }, "".concat(e.name, "-").concat(n))
                            })
                        })]
                    })]
                })
            }
            var C = t(36117),
                A = t.n(C);

            function S(e) {
                let n = A()(),
                    t = A()(e).diff(n, "second");
                if (t <= 0) return {
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                };
                let r = Math.floor(t / 86400),
                    a = Math.floor(t % 86400 / 3600);
                return {
                    days: r,
                    hours: a,
                    minutes: Math.floor(t % 3600 / 60),
                    seconds: t % 60
                }
            }

            function T() {
                let e = (0, a.useRef)(null),
                    {
                        weddingDetails: n
                    } = (0, s.d)(),
                    t = (0, m.Rz)(null == n ? void 0 : n.weddingDate, null == n ? void 0 : n.weddingTime),
                    [i, o] = (0, a.useState)(() => S(t)),
                    l = (0, a.useRef)(i);
                return (0, a.useEffect)(() => {
                    let e = setInterval(() => {
                        o(S(t))
                    }, 1e3);
                    return () => clearInterval(e)
                }, [t]), (0, a.useEffect)(() => {
                    let n = l.current;
                    ["days", "hours", "minutes", "seconds"].forEach((t, r) => {
                        if (n[t] !== i[t]) {
                            var a;
                            let n = null == (a = e.current) ? void 0 : a.querySelector(".rp-countdown__value--".concat(t));
                            n && c.Ay.fromTo(n, {
                                y: -8,
                                opacity: .4
                            }, {
                                y: 0,
                                opacity: 1,
                                duration: .35,
                                ease: "power2.out"
                            })
                        }
                    }), l.current = i
                }, [i]), (0, p.L)(() => {
                    let n = {
                        trigger: e.current,
                        start: "top 88%",
                        toggleActions: "play none none none"
                    };
                    c.Ay.from(".rp-countdown__title, .rp-countdown__subtitle", {
                        scrollTrigger: n,
                        y: 30,
                        opacity: 0,
                        duration: .8,
                        stagger: .15,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-countdown__cell", {
                        scrollTrigger: n,
                        y: 40,
                        opacity: 0,
                        duration: .85,
                        stagger: .1,
                        ease: "back.out(1.7)"
                    }), c.Ay.to(".rp-countdown__jali", {
                        yPercent: -15,
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.5
                        },
                        ease: "none"
                    })
                }, {
                    scope: e
                }), (0, r.jsxs)("section", {
                    className: "rp-countdown rp-section",
                    ref: e,
                    children: [(0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1200,
                        height: 1200,
                        className: "rp-countdown__jali"
                    }), (0, r.jsx)("div", {
                        className: "rp-countdown__bg"
                    }), (0, r.jsxs)("div", {
                        className: "rp-container rp-countdown__inner",
                        children: [(0, r.jsx)("p", {
                            className: "rp-countdown__pretitle rp-font-label",
                            children: "Sacred Muhurat"
                        }), (0, r.jsx)("h2", {
                            className: "rp-countdown__title rp-font-heading",
                            children: "Countdown to the Big Day"
                        }), (0, r.jsx)("p", {
                            className: "rp-countdown__subtitle rp-font-serif",
                            children: "The auspicious moment is getting closer."
                        }), (0, r.jsx)("div", {
                            className: "rp-countdown__grid",
                            children: ["days", "hours", "minutes", "seconds"].map(e => (0, r.jsxs)("div", {
                                className: "rp-countdown__cell",
                                children: [(0, r.jsx)("span", {
                                    className: "rp-countdown__value rp-countdown__value--".concat(e, " rp-font-heading"),
                                    children: String(i[e]).padStart(2, "0")
                                }), (0, r.jsx)("span", {
                                    className: "rp-countdown__label rp-font-label",
                                    children: e.charAt(0).toUpperCase() + e.slice(1)
                                })]
                            }, e))
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 620,
                            height: 70,
                            className: "rp-countdown__divider"
                        })]
                    })]
                })
            }
            c.Ay.registerPlugin(d.u);
            var L = t(79316);
            t(89159), c.Ay.registerPlugin(d.u);
            let z = ["/assets/royal-premium/ext-couple-hero.jpg", "/assets/royal-premium/ext-mehndi-hands.jpg", "/assets/royal-premium/dl-india-ceremony.jpg", "/assets/royal-premium/dl-india-couple-portrait.jpg", "/assets/royal-premium/dl-india-groom-ritual.jpg", "/assets/royal-premium/dl-india-pheras.jpg"];

            function M() {
                let {
                    gallery: e,
                    slug: n
                } = (0, s.d)(), t = (0, a.useRef)(null), [i, o] = (0, a.useState)(-1), l = (0, m.GP)(e), d = l.length ? l : z, h = ["rp-gallery", "rp-section", ["chaitanya-sailalitha-wedding-invitation"].includes(n) && "rp-gallery--fifth-full", ["chaitanya-sailalitha-wedding-invitation"].includes(n) && "rp-gallery--sixth-full", ["chaitanya-sailalitha-wedding-invitation", "naveen-kumar-laxmi-bhavana-wedding-invitation"].includes(n) && "rp-gallery--last-full"].filter(Boolean).join(" ");
                return (0, p.L)(() => {
                    var e, n;
                    c.Ay.from(".rp-gallery__title, .rp-gallery__subtitle", {
                        scrollTrigger: {
                            trigger: t.current,
                            start: "top 84%",
                            toggleActions: "play none none none"
                        },
                        y: 28,
                        opacity: 0,
                        duration: .8,
                        stagger: .12,
                        ease: "power3.out"
                    });
                    let r = null == (e = t.current) ? void 0 : e.querySelectorAll(".rp-gallery__item");
                    null == r || r.forEach((e, n) => {
                        c.Ay.from(e, {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 92%",
                                toggleActions: "play none none none"
                            },
                            scale: .7,
                            opacity: 0,
                            rotation: c.Ay.utils.random(-5, 5),
                            y: 40,
                            duration: .8,
                            delay: .08 * n,
                            ease: "power3.out"
                        })
                    });
                    let a = null == (n = t.current) ? void 0 : n.querySelectorAll(".rp-gallery__image");
                    null == a || a.forEach(e => {
                        c.Ay.to(e, {
                            yPercent: -8,
                            scrollTrigger: {
                                trigger: e,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1
                            },
                            ease: "none"
                        })
                    })
                }, {
                    scope: t,
                    dependencies: [d.length]
                }), (0, r.jsxs)("section", {
                    className: h,
                    ref: t,
                    children: [(0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1200,
                        height: 1200,
                        className: "rp-gallery__jali"
                    }), (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-gallery__pretitle rp-font-label",
                            children: "Captured Chapters"
                        }), (0, r.jsx)("h2", {
                            className: "rp-gallery__title rp-font-heading",
                            children: "Memories in Bloom"
                        }), (0, r.jsx)("p", {
                            className: "rp-gallery__subtitle rp-font-serif",
                            children: "A glimpse of moments leading to our celebration."
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 520,
                            height: 48,
                            className: "rp-gallery__divider"
                        }), (0, r.jsx)("div", {
                            className: "rp-gallery__grid",
                            children: d.map((e, n) => (0, r.jsx)("button", {
                                className: "rp-gallery__item",
                                type: "button",
                                onClick: () => o(n),
                                children: (0, r.jsx)(u.default, {
                                    src: e,
                                    alt: "Gallery photo ".concat(n + 1),
                                    width: 460,
                                    height: 560,
                                    className: "rp-gallery__image"
                                })
                            }, "".concat(e, "-").concat(n)))
                        })]
                    }), (0, r.jsx)(L.Ay, {
                        open: i >= 0,
                        close: () => o(-1),
                        index: i,
                        slides: d.map(e => ({
                            src: e
                        }))
                    })]
                })
            }

            function D(e) {
                let {
                    onVideoPlay: n,
                    onVideoPause: t
                } = e, i = (0, a.useRef)(null), o = (0, a.useRef)(null), l = (0, a.useRef)(null), d = (0, a.useRef)(null), {
                    videoSection: m,
                    sectionVisibility: h
                } = (0, s.d)();
                if ((null == h ? void 0 : h.showVideo) === !1 || !(null == m ? void 0 : m.videoUrl)) return null;
                let {
                    videoUrl: g,
                    videoTitle: _,
                    videoOrientation: v
                } = m, y = _ || "A Glimpse of Our Journey", f = function(e) {
                    let n = e.match(/(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
                    return n ? n[1] : null
                }(g), x = f ? null : function(e) {
                    let n = e.match(/vimeo\.com\/(\d+)/);
                    return n ? n[1] : null
                }(g), b = f ? "rp-yt-".concat(f) : void 0;
                return (0, p.L)(() => {
                    c.Ay.from(".rp-video__title, .rp-video__subtitle", {
                        scrollTrigger: {
                            trigger: i.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        },
                        y: 28,
                        opacity: 0,
                        stagger: .12,
                        duration: .8,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-video__player", {
                        scrollTrigger: {
                            trigger: ".rp-video__player",
                            start: "top 90%",
                            toggleActions: "play none none none"
                        },
                        y: 50,
                        opacity: 0,
                        scale: .96,
                        duration: 1,
                        ease: "power3.out"
                    })
                }, {
                    scope: i
                }), (0, a.useEffect)(() => {
                    var e;
                    if (!f || !b || !n || !t) return;
                    let r = () => {
                        var e;
                        (null == (e = window.YT) ? void 0 : e.Player) && !d.current && (d.current = new window.YT.Player(b, {
                            events: {
                                onStateChange: e => {
                                    let r = window.YT;
                                    e.data === r.PlayerState.PLAYING ? n() : (e.data === r.PlayerState.PAUSED || e.data === r.PlayerState.ENDED) && t()
                                }
                            }
                        }))
                    };
                    if (null == (e = window.YT) ? void 0 : e.Player) r();
                    else {
                        let e = window.onYouTubeIframeAPIReady;
                        if (window.onYouTubeIframeAPIReady = () => {
                                null == e || e(), r()
                            }, !document.querySelector('script[src*="youtube.com/iframe_api"]')) {
                            let e = document.createElement("script");
                            e.src = "https://www.youtube.com/iframe_api", document.head.appendChild(e)
                        }
                    }
                    return () => {
                        d.current = null
                    }
                }, [f, b, n, t]), (0, a.useEffect)(() => {
                    if (!x || !n || !t) return;
                    let e = o.current;
                    if (!e) return;
                    let r = e => {
                        if ("https://player.vimeo.com" === e.origin) try {
                            let r = "string" == typeof e.data ? JSON.parse(e.data) : e.data;
                            "play" === r.event && n(), ("pause" === r.event || "ended" === r.event) && t()
                        } catch (e) {}
                    };
                    window.addEventListener("message", r);
                    let a = () => {
                        var n, t, r;
                        let a = "https://player.vimeo.com";
                        null == (n = e.contentWindow) || n.postMessage('{"method":"addEventListener","value":"play"}', a), null == (t = e.contentWindow) || t.postMessage('{"method":"addEventListener","value":"pause"}', a), null == (r = e.contentWindow) || r.postMessage('{"method":"addEventListener","value":"ended"}', a)
                    };
                    return e.addEventListener("load", a), e.contentWindow && a(), () => {
                        window.removeEventListener("message", r), e.removeEventListener("load", a)
                    }
                }, [x, n, t]), (0, a.useEffect)(() => {
                    let e = l.current;
                    if (e && n && t) return e.addEventListener("play", n), e.addEventListener("pause", t), e.addEventListener("ended", t), () => {
                        e.removeEventListener("play", n), e.removeEventListener("pause", t), e.removeEventListener("ended", t)
                    }
                }, [n, t]), (0, r.jsx)("section", {
                    className: "rp-video rp-section".concat("portrait" === v ? " rp-video--portrait" : ""),
                    ref: i,
                    children: (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-video__pretitle rp-font-label",
                            children: "Our Story"
                        }), (0, r.jsx)("h2", {
                            className: "rp-video__title rp-font-heading",
                            children: y
                        }), (0, r.jsx)("p", {
                            className: "rp-video__subtitle rp-font-serif",
                            children: "A special glimpse of the moments that led us here."
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 520,
                            height: 48,
                            className: "rp-video__divider"
                        }), (0, r.jsxs)("div", {
                            className: "rp-video__player",
                            children: [f && (0, r.jsx)("iframe", {
                                id: b,
                                className: "rp-video__iframe",
                                src: "https://www.youtube.com/embed/".concat(f, "?rel=0&modestbranding=1&vq=hd1080&hd=1&enablejsapi=1"),
                                title: y,
                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                allowFullScreen: !0,
                                loading: "lazy"
                            }), x && (0, r.jsx)("iframe", {
                                ref: o,
                                className: "rp-video__iframe",
                                src: "https://player.vimeo.com/video/".concat(x, "?byline=0&portrait=0&api=1"),
                                title: y,
                                allow: "autoplay; fullscreen; picture-in-picture",
                                allowFullScreen: !0,
                                loading: "lazy"
                            }), !f && !x && (0, r.jsx)("video", {
                                ref: l,
                                className: "rp-video__native",
                                controls: !0,
                                preload: "metadata",
                                playsInline: !0,
                                children: (0, r.jsx)("source", {
                                    src: g
                                })
                            })]
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            let E = [{
                    label: "Pre-Wedding Events",
                    name: "Private Farmhouse",
                    address: "4160 Matt Hwy, Cumming, GA 30028",
                    directionsUrl: "https://maps.app.goo.gl/Voo2mQKC1ePaa2Gh6",
                    showParkingImg: !0
                }, {
                    label: "Wedding Ceremony",
                    name: "Jade Banquets",
                    address: "4675 River Green Pkwy, Duluth, GA 30096",
                    directionsUrl: "https://maps.app.goo.gl/e6VvyKmp1d7rBms9A",
                    showParkingImg: !1
                }],
                P = [{
                    label: "Wedding Ceremony",
                    name: "Jade Banquets",
                    address: "4675 River Green Pkwy, Duluth, GA 30096",
                    directionsUrl: "https://maps.app.goo.gl/e6VvyKmp1d7rBms9A",
                    showParkingImg: !1
                }],
                W = [{
                    name: "Holiday Inn Express & Suites Atlanta-Cumming by IHG",
                    address: "870 Buford Hwy, Cumming, GA 30041",
                    phone: "+1 678-845-7100",
                    note: "Close to Farmhouse and Jade Banquets"
                }, {
                    name: "Hampton Inn Cumming",
                    address: "915 Ronald Reagan Blvd, Cumming, GA 30041",
                    phone: "+1 770-889-0877",
                    note: "Close to Farmhouse and Jade Banquets"
                }, {
                    name: "Hilton Garden Inn Atlanta North / Johns Creek",
                    address: "11695 Medlock Bridge Rd, Johns Creek, GA 30097",
                    phone: "+1 770-476-1966",
                    note: "Close to Farmhouse and Jade Banquets"
                }, {
                    name: "Hampton Inn & Suites Atlanta / Duluth / Gwinnett County",
                    address: "1725 Pineland Rd, Duluth, GA 30096",
                    phone: "+1 770-931-9800",
                    note: "Close to Jade Banquets"
                }],
                R = [{
                    name: "Hampton Inn & Suites Atlanta / Duluth / Gwinnett County",
                    address: "1725 Pineland Rd, Duluth, GA 30096",
                    phone: "+1 770-931-9800",
                    note: "Close to Jade Banquets"
                }, {
                    name: "Holiday Inn Express & Suites Atlanta NE - Duluth by IHG",
                    address: "3530 Breckinridge Blvd, Duluth, GA 30096",
                    phone: "+1 678-405-2900",
                    note: "Close to Jade Banquets"
                }, {
                    name: "Hilton Garden Inn Atlanta North / Johns Creek",
                    address: "11695 Medlock Bridge Rd, Johns Creek, GA 30097",
                    phone: "+1 770-476-1966",
                    note: "Close to Jade Banquets"
                }];

            function F() {
                let e = (0, a.useRef)(null),
                    {
                        venue: n,
                        weddingDetails: t,
                        events: i,
                        slug: o
                    } = (0, s.d)(),
                    l = "aditya-rithika-wedding-invitation-2" === o,
                    d = (null == n ? void 0 : n.venueName) || "The Imperial Courtyard",
                    h = (null == n ? void 0 : n.venueAddress) || "Chanakyapuri, New Delhi, India",
                    g = (0, m.Sb)(null == t ? void 0 : t.weddingDate, "short") || (null == t ? void 0 : t.weddingDateDisplay) || "Date to be announced",
                    _ = (null == t ? void 0 : t.weddingTime) || "7:30 PM onwards",
                    v = (0, m.xm)(i),
                    y = (null == n ? void 0 : n.venueMapEmbed) ? (0, m.nN)(n.venueMapEmbed, d, h) : null,
                    f = (null == n ? void 0 : n.venueDirectionsUrl) || (null == n ? void 0 : n.venueMapEmbed) || "",
                    x = ["Arrive 30 minutes early for welcome rituals", "Traditional attire is warmly encouraged", "Parking and valet support available on-site"].filter(e => !("pavan-akhila-weeding-invitation" === o && e.includes("valet")));
                return ((0, p.L)(() => {
                    var n;
                    c.Ay.from(".rp-venue__title, .rp-venue__subtitle", {
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        },
                        y: 28,
                        opacity: 0,
                        stagger: .12,
                        duration: .8,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-venue__event-card", {
                        scrollTrigger: {
                            trigger: ".rp-venue__event-cards",
                            start: "top 90%",
                            toggleActions: "play none none none"
                        },
                        scale: .85,
                        y: 16,
                        opacity: 0,
                        stagger: .12,
                        duration: .7,
                        ease: "back.out(1.4)"
                    }), c.Ay.from(".rp-venue__chips .rp-chip", {
                        scrollTrigger: {
                            trigger: ".rp-venue__chips",
                            start: "top 90%",
                            toggleActions: "play none none none"
                        },
                        scale: .8,
                        opacity: 0,
                        stagger: .1,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }), c.Ay.from(".rp-venue__card", {
                        scrollTrigger: {
                            trigger: ".rp-venue__card",
                            start: "top 90%",
                            toggleActions: "play none none none"
                        },
                        y: 50,
                        opacity: 0,
                        scale: .96,
                        duration: 1,
                        ease: "power3.out"
                    });
                    let t = null == (n = e.current) ? void 0 : n.querySelector(".rp-venue__map-wrap");
                    t && c.Ay.from(t, {
                        scrollTrigger: {
                            trigger: t,
                            start: "top 92%",
                            toggleActions: "play none none none"
                        },
                        clipPath: "inset(100% 0% 0% 0%)",
                        duration: 1,
                        ease: "power2.out"
                    }), c.Ay.from(".rp-venue__notes-list li", {
                        scrollTrigger: {
                            trigger: ".rp-venue__notes",
                            start: "top 92%",
                            toggleActions: "play none none none"
                        },
                        x: -20,
                        opacity: 0,
                        stagger: .12,
                        duration: .6,
                        ease: "power2.out"
                    })
                }, {
                    scope: e
                }), "aditya-rithika-wedding-invitation" === o || l) ? (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n          .rp-venue__parking-img-wrap {\n            width: 100%;\n            border-radius: 6px;\n            overflow: hidden;\n            margin: 12px 0 4px;\n          }\n          .rp-venue__parking-img-wrap img {\n            width: 100%;\n            height: auto;\n            display: block;\n          }\n          .rp-venue__hotel-list {\n            list-style: none;\n            padding: 0;\n            margin: 8px 0 0;\n            display: flex;\n            flex-direction: column;\n            gap: 10px;\n          }\n          .rp-venue__hotel-list li {\n            padding: 10px 14px;\n            border: 1px solid rgba(249,212,136,0.2);\n            border-radius: 5px;\n            background: rgba(255,255,255,0.03);\n          }\n          .rp-venue__hotel-name {\n            display: block;\n            font-family: var(--rp-font-cormorant, serif);\n            font-size: 1.05rem;\n            font-weight: 600;\n            color: #f5d99d;\n            margin-bottom: 4px;\n            line-height: 1.3;\n          }\n          .rp-venue__hotel-address {\n            display: block;\n            font-family: var(--rp-font-manrope, sans-serif);\n            font-size: 0.72rem;\n            color: rgba(255,255,255,0.55);\n            margin-bottom: 1px;\n          }\n          .rp-venue__hotel-phone {\n            display: block;\n            font-family: var(--rp-font-manrope, sans-serif);\n            font-size: 0.72rem;\n            color: rgba(255,255,255,0.55);\n            margin-bottom: 5px;\n          }\n          .rp-venue__hotel-note {\n            display: block;\n            font-family: var(--rp-font-manrope, sans-serif);\n            font-size: 0.65rem;\n            letter-spacing: 0.06em;\n            color: rgba(249,212,136,0.65);\n            text-transform: uppercase;\n          }\n        "
                        }
                    }), (0, r.jsx)("section", {
                        className: "rp-venue rp-section",
                        ref: e,
                        children: (0, r.jsxs)("div", {
                            className: "rp-container",
                            children: [(0, r.jsx)("p", {
                                className: "rp-venue__pretitle rp-font-label",
                                children: "Venue Guide"
                            }), (0, r.jsx)("h2", {
                                className: "rp-venue__title rp-font-heading",
                                children: "Venue & Accommodation"
                            }), (0, r.jsx)("p", {
                                className: "rp-venue__subtitle rp-font-serif",
                                children: "Save the details and arrive with ease."
                            }), (0, r.jsxs)("div", {
                                className: "rp-venue__multi",
                                children: [(l ? P : E).map(e => (0, r.jsxs)("div", {
                                    className: "rp-venue__card rp-venue__card--multi",
                                    children: [(0, r.jsx)("p", {
                                        className: "rp-venue__event-badge rp-font-label",
                                        children: e.label
                                    }), (0, r.jsx)("h3", {
                                        className: "rp-venue__name rp-font-heading",
                                        children: e.name
                                    }), (0, r.jsx)("p", {
                                        className: "rp-venue__address rp-font-serif",
                                        children: e.address
                                    }), e.showParkingImg && (0, r.jsx)("div", {
                                        className: "rp-venue__parking-img-wrap",
                                        children: (0, r.jsx)(u.default, {
                                            src: "/assets/royal-premium/aditya-rithika-parking.jpg",
                                            alt: "Farmhouse parking directions",
                                            width: 600,
                                            height: 400,
                                            style: {
                                                width: "100%",
                                                height: "auto"
                                            }
                                        })
                                    }), (0, r.jsx)("a", {
                                        className: "rp-venue__btn rp-font-label",
                                        href: e.directionsUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: "Get Directions"
                                    })]
                                }, e.label)), (0, r.jsxs)("div", {
                                    className: "rp-venue__card rp-venue__card--multi rp-venue__card--hotels",
                                    children: [(0, r.jsx)("p", {
                                        className: "rp-venue__event-badge rp-font-label",
                                        children: "Hotel Suggestions Nearby"
                                    }), (0, r.jsx)("ul", {
                                        className: "rp-venue__hotel-list",
                                        children: (l ? R : W).map(e => (0, r.jsxs)("li", {
                                            children: [(0, r.jsx)("span", {
                                                className: "rp-venue__hotel-name",
                                                children: e.name
                                            }), (0, r.jsx)("span", {
                                                className: "rp-venue__hotel-address",
                                                children: e.address
                                            }), (0, r.jsx)("span", {
                                                className: "rp-venue__hotel-phone",
                                                children: e.phone
                                            }), (0, r.jsx)("span", {
                                                className: "rp-venue__hotel-note",
                                                children: e.note
                                            })]
                                        }, e.name))
                                    })]
                                })]
                            })]
                        })
                    })]
                }) : (0, r.jsx)("section", {
                    className: "rp-venue rp-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-venue__pretitle rp-font-label",
                            children: "Venue Guide"
                        }), (0, r.jsx)("h2", {
                            className: "rp-venue__title rp-font-heading",
                            children: "Venue & Travel"
                        }), (0, r.jsx)("p", {
                            className: "rp-venue__subtitle rp-font-serif",
                            children: "Save the date and arrive with ease."
                        }), v.length > 0 ? (0, r.jsx)("div", {
                            className: "rp-venue__event-cards",
                            children: v.map((e, n) => (0, r.jsxs)("div", {
                                className: "rp-venue__event-card",
                                children: [(0, r.jsx)("span", {
                                    className: "rp-venue__event-name rp-font-label",
                                    children: e.name
                                }), (0, r.jsx)("span", {
                                    className: "rp-venue__event-detail rp-font-serif",
                                    children: [e.date, e.time].filter(Boolean).join(" \xb7 ")
                                })]
                            }, n))
                        }) : (0, r.jsxs)("div", {
                            className: "rp-venue__chips",
                            children: [(0, r.jsx)("span", {
                                className: "rp-chip rp-font-label",
                                children: g
                            }), (0, r.jsx)("span", {
                                className: "rp-chip rp-font-label",
                                children: _
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "rp-venue__card",
                            children: [(0, r.jsx)("h3", {
                                className: "rp-venue__name rp-font-heading",
                                children: d
                            }), (0, r.jsx)("p", {
                                className: "rp-venue__address rp-font-serif",
                                children: h
                            }), y && (0, r.jsx)("div", {
                                className: "rp-venue__map-wrap",
                                children: (0, r.jsx)("iframe", {
                                    className: "rp-venue__map",
                                    src: y,
                                    loading: "lazy",
                                    allowFullScreen: !0,
                                    referrerPolicy: "no-referrer-when-downgrade",
                                    title: "Venue map"
                                })
                            }), f && (0, r.jsx)("a", {
                                className: "rp-venue__btn rp-font-label",
                                href: f,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "Get Directions"
                            }), (0, r.jsxs)("div", {
                                className: "rp-venue__notes",
                                children: [(0, r.jsx)("h4", {
                                    className: "rp-venue__notes-title rp-font-heading",
                                    children: "Travel Notes"
                                }), (0, r.jsx)("ul", {
                                    className: "rp-venue__notes-list rp-font-serif",
                                    children: x.map(e => (0, r.jsx)("li", {
                                        children: e
                                    }, e))
                                })]
                            })]
                        })]
                    })
                })
            }
            var I = t(60890),
                G = t(98267);

            function B() {
                let e = (0, a.useRef)(null),
                    {
                        livestream: n,
                        sectionVisibility: t,
                        slug: i
                    } = (0, s.d)();
                if ((null == t ? void 0 : t.showLivestream) === !1 || !(null == n ? void 0 : n.livestreamEnabled) || !(null == n ? void 0 : n.livestreamUrl)) return null;
                let o = (0, G.e)(n.livestreamUrl, i);
                return (0, p.L)(() => {
                    c.Ay.from(".rp-live__card", {
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 86%",
                            toggleActions: "play none none none"
                        },
                        y: 40,
                        opacity: 0,
                        scale: .96,
                        duration: .9,
                        ease: "power3.out"
                    }), c.Ay.to(".rp-live__dot", {
                        scale: 1.4,
                        opacity: .5,
                        duration: .8,
                        ease: "sine.inOut",
                        yoyo: !0,
                        repeat: -1
                    })
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "rp-live rp-section",
                    ref: e,
                    children: (0, r.jsx)("div", {
                        className: "rp-container",
                        children: (0, r.jsxs)("div", {
                            className: "rp-live__card",
                            children: [(0, r.jsxs)("div", {
                                className: "rp-live__badge rp-font-label",
                                children: [(0, r.jsx)("span", {
                                    className: "rp-live__dot"
                                }), "Live Stream"]
                            }), (0, r.jsx)(u.default, {
                                src: "/assets/royal-premium/ornate-divider.svg",
                                alt: "",
                                width: 300,
                                height: 32,
                                className: "rp-live__divider"
                            }), (0, r.jsx)("h2", {
                                className: "rp-live__title rp-font-heading",
                                children: "Watch Live"
                            }), (0, r.jsx)("p", {
                                className: "rp-live__subtitle rp-font-serif",
                                children: "Can't make it in person? Join us virtually as we celebrate this beautiful moment together."
                            }), (0, r.jsxs)("a", {
                                href: o,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "rp-live__btn rp-font-label",
                                children: [(0, r.jsx)(I.A, {
                                    size: 18,
                                    strokeWidth: 2
                                }), "Join Live Stream"]
                            }), (0, r.jsx)("p", {
                                className: "rp-live__note rp-font-serif",
                                children: "The live stream will begin 30 minutes before the ceremony."
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u);
            var V = t(71708),
                q = t(61817);
            let U = {
                "aditya-rithika-wedding-invitation": 2
            };
            c.Ay.registerPlugin(d.u);
            let O = [{
                    id: "event1",
                    name: "Mehndi & DJ Night"
                }, {
                    id: "event2",
                    name: "Haldi Ceremony"
                }, {
                    id: "event3",
                    name: "Pellikuthuru & Pellikoduku"
                }, {
                    id: "event4",
                    name: "Wedding Ceremony"
                }],
                Y = [{
                    id: "event1",
                    name: "Wedding Ceremony"
                }];

            function H() {
                var e;
                let n = (0, a.useRef)(null),
                    {
                        rsvpSettings: t,
                        shareCalendar: i,
                        coupleDetails: o,
                        slug: l,
                        events: d
                    } = (0, s.d)(),
                    m = "pavan-akhila-weeding-invitation" === l,
                    h = "aditya-rithika-wedding-invitation" === l,
                    g = "aditya-rithika-wedding-invitation-2" === l,
                    _ = "srivatsan-anisha-wedding-invitation" === l,
                    v = h || g,
                    y = !v && (e = d) ? Array.from({
                        length: 8
                    }, (e, n) => n + 1).filter(n => e["event".concat(n, "Enabled")]).map(n => ({
                        id: "event".concat(n),
                        name: e["event".concat(n, "Name")] || "",
                        date: e["event".concat(n, "Date")] || ""
                    })).filter(e => e.name.trim()) : [],
                    [f, x] = (0, a.useState)(null),
                    [b, j] = (0, a.useState)(""),
                    [w, N] = (0, a.useState)("1"),
                    [k, C] = (0, a.useState)("0"),
                    [A, S] = (0, a.useState)(null),
                    [T, L] = (0, a.useState)([]),
                    [z, M] = (0, a.useState)(""),
                    [D, E] = (0, a.useState)(!1),
                    [P, W] = (0, a.useState)(!1),
                    [R, F] = (0, a.useState)(""),
                    I = (null == o ? void 0 : o.groomFirstName) || "Aarav",
                    G = (null == o ? void 0 : o.brideFirstName) || "Mira",
                    B = !0 === f && y.length > 1,
                    H = g ? Y : O,
                    J = e => {
                        L(n => n.includes(e) ? n.filter(n => n !== e) : [...n, e])
                    };
                (0, p.L)(() => {
                    let e = {
                        trigger: n.current,
                        start: "top 84%",
                        toggleActions: "play none none none"
                    };
                    c.Ay.from(".rp-rsvp__title", {
                        scrollTrigger: e,
                        y: 30,
                        opacity: 0,
                        scale: .95,
                        duration: .85,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-rsvp__subtitle", {
                        scrollTrigger: e,
                        y: 20,
                        opacity: 0,
                        duration: .7,
                        delay: .15
                    }), c.Ay.from(".rp-rsvp__card", {
                        scrollTrigger: e,
                        y: 50,
                        opacity: 0,
                        duration: 1,
                        ease: "power3.out",
                        delay: .2
                    }), c.Ay.to(".rp-rsvp__jali", {
                        yPercent: -12,
                        scrollTrigger: {
                            trigger: n.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.5
                        },
                        ease: "none"
                    })
                }, {
                    scope: n
                });
                let X = async e => {
                        if (e.preventDefault(), !(null == t ? void 0 : t.rsvpEmail)) return;
                        W(!0), F("");
                        let n = await (0, q.A)({
                            rsvpEmail: t.rsvpEmail,
                            rsvpSubject: t.rsvpSubject || "".concat(I, " & ").concat(G, " RSVP"),
                            invitationSlug: l,
                            formData: {
                                name: b,
                                attending: !0 === f,
                                adults: w,
                                kids: k,
                                accommodation: m ? !0 === A : void 0,
                                events: g && !0 === f ? ["Wedding Ceremony"] : h && !0 === f ? T.map(e => {
                                    var n, t;
                                    return null != (t = null == (n = H.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                                }) : B ? T.map(e => {
                                    var n, t;
                                    return null != (t = null == (n = y.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                                }) : void 0,
                                message: z || void 0
                            }
                        });
                        if (W(!1), !n.success) return void F(n.error || "Something went wrong. Please try again.");
                        E(!0), (0, V.default)({
                            particleCount: 120,
                            spread: 70,
                            origin: {
                                y: .7
                            },
                            colors: ["#f9d488", "#f3acbf", "#fef2d7", "#ce8f34", "#f2c9d1"]
                        })
                    },
                    Q = () => {
                        var e;
                        let n = (null == i ? void 0 : i.whatsappMessage) || "Join us for the wedding celebration of ".concat(I, " & ").concat(G),
                            t = null != (e = U[l]) ? e : null,
                            r = "".concat(window.location.origin).concat(window.location.pathname).concat(t ? "?v=".concat(t) : ""),
                            a = "https://wa.me/?text=".concat(encodeURIComponent("".concat(n, "\n").concat(r)));
                        window.open(a, "_blank", "noopener,noreferrer")
                    };
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .rp-rsvp__events {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    margin-top: 4px;\n    width: 100%;\n  }\n  .rp-rsvp__event-item {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 7px 12px;\n    border: 1px solid rgba(249, 212, 136, 0.25);\n    border-radius: 5px;\n    cursor: pointer;\n    transition: border-color 0.2s ease, background 0.2s ease;\n    background: rgba(255, 255, 255, 0.03);\n  }\n  .rp-rsvp__event-item:hover {\n    border-color: rgba(249, 212, 136, 0.5);\n    background: rgba(249, 212, 136, 0.05);\n  }\n  .rp-rsvp__event-item.is-selected {\n    border-color: rgba(249, 212, 136, 0.8);\n    background: rgba(249, 212, 136, 0.08);\n  }\n  .rp-rsvp__event-check { display: none; }\n  .rp-rsvp__event-tick {\n    flex-shrink: 0;\n    width: 16px;\n    height: 16px;\n    border: 1.5px solid rgba(249, 212, 136, 0.4);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: border-color 0.2s ease, background 0.2s ease;\n  }\n  .rp-rsvp__event-item.is-selected .rp-rsvp__event-tick {\n    border-color: #f9d488;\n    background: #f9d488;\n  }\n  .rp-rsvp__event-name {\n    flex: 1;\n    font-size: 0.75rem;\n    color: rgba(255, 255, 255, 0.85);\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n  }\n  .rp-rsvp__event-date {\n    font-size: 0.68rem;\n    color: rgba(255, 255, 255, 0.38);\n    letter-spacing: 0.03em;\n  }\n  .rp-rsvp__guest-row {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 16px;\n    width: 100%;\n  }\n"
                        }
                    }), (0, r.jsxs)("section", {
                        className: "rp-rsvp rp-section",
                        ref: n,
                        children: [(0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/jali-pattern.svg",
                            alt: "",
                            width: 1200,
                            height: 1200,
                            className: "rp-rsvp__jali"
                        }), (0, r.jsxs)("div", {
                            className: "rp-container",
                            children: [(0, r.jsx)("p", {
                                className: "rp-rsvp__pretitle rp-font-label",
                                children: "Join The Celebration"
                            }), (0, r.jsx)("h2", {
                                className: "rp-rsvp__title rp-font-heading",
                                children: _ ? "RSVP" : "RSVP & Share"
                            }), (0, r.jsx)("p", {
                                className: "rp-rsvp__subtitle rp-font-serif",
                                children: "We would be honored to celebrate this day with you."
                            }), (0, r.jsx)("div", {
                                className: "rp-rsvp__card",
                                children: D ? (0, r.jsxs)("div", {
                                    className: "rp-rsvp__success",
                                    children: [(0, r.jsx)("p", {
                                        className: "rp-rsvp__success-title rp-font-heading",
                                        children: "Thank you for your response"
                                    }), (0, r.jsx)("p", {
                                        className: "rp-font-serif",
                                        children: "Your blessings mean the world to us."
                                    }), !v && !_ && (0, r.jsx)("button", {
                                        type: "button",
                                        className: "rp-rsvp__whatsapp rp-font-label",
                                        onClick: Q,
                                        children: "Share Invitation on WhatsApp"
                                    })]
                                }) : (0, r.jsxs)("form", {
                                    className: "rp-rsvp__form",
                                    onSubmit: X,
                                    children: [(0, r.jsxs)("div", {
                                        className: "rp-rsvp__attendance",
                                        children: [(0, r.jsx)("button", {
                                            type: "button",
                                            className: "rp-rsvp__attendance-btn".concat(!0 === f ? " is-active" : ""),
                                            onClick: () => x(!0),
                                            children: "Joyfully Accept"
                                        }), (0, r.jsx)("button", {
                                            type: "button",
                                            className: "rp-rsvp__attendance-btn".concat(!1 === f ? " is-active" : ""),
                                            onClick: () => x(!1),
                                            children: "Regretfully Decline"
                                        })]
                                    }), v ? (0, r.jsxs)(r.Fragment, {
                                        children: [null !== f && (0, r.jsxs)("label", {
                                            className: "rp-rsvp__field rp-font-label",
                                            children: ["Your Name", (0, r.jsx)("input", {
                                                className: "rp-rsvp__input",
                                                value: b,
                                                onChange: e => j(e.target.value),
                                                placeholder: "Enter your name",
                                                required: !0
                                            })]
                                        }), !0 === f && (0, r.jsxs)(r.Fragment, {
                                            children: [!g && (0, r.jsxs)("div", {
                                                className: "rp-rsvp__field rp-font-label",
                                                children: ["Events You'll Attend", (0, r.jsx)("div", {
                                                    className: "rp-rsvp__events",
                                                    children: H.map(e => {
                                                        let n = T.includes(e.id);
                                                        return (0, r.jsxs)("label", {
                                                            className: "rp-rsvp__event-item".concat(n ? " is-selected" : ""),
                                                            children: [(0, r.jsx)("input", {
                                                                type: "checkbox",
                                                                checked: n,
                                                                onChange: () => J(e.id),
                                                                className: "rp-rsvp__event-check"
                                                            }), (0, r.jsx)("span", {
                                                                className: "rp-rsvp__event-tick",
                                                                "aria-hidden": "true",
                                                                children: n && (0, r.jsx)("svg", {
                                                                    width: "8",
                                                                    height: "6",
                                                                    viewBox: "0 0 10 8",
                                                                    fill: "none",
                                                                    children: (0, r.jsx)("path", {
                                                                        d: "M1 4L3.8 7L9 1",
                                                                        stroke: "#1a0e00",
                                                                        strokeWidth: "2",
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round"
                                                                    })
                                                                })
                                                            }), (0, r.jsx)("span", {
                                                                className: "rp-rsvp__event-name",
                                                                children: e.name
                                                            })]
                                                        }, e.id)
                                                    })
                                                })]
                                            }), (0, r.jsxs)("div", {
                                                className: "rp-rsvp__guest-row",
                                                children: [(0, r.jsxs)("label", {
                                                    className: "rp-rsvp__field rp-font-label",
                                                    children: ["Adults", (0, r.jsx)("select", {
                                                        className: "rp-rsvp__select",
                                                        value: w,
                                                        onChange: e => N(e.target.value),
                                                        children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                }), (0, r.jsxs)("label", {
                                                    className: "rp-rsvp__field rp-font-label",
                                                    children: ["Kids", (0, r.jsx)("select", {
                                                        className: "rp-rsvp__select",
                                                        value: k,
                                                        onChange: e => C(e.target.value),
                                                        children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                })]
                                            }), (0, r.jsxs)("label", {
                                                className: "rp-rsvp__field rp-font-label",
                                                children: ["Message", (0, r.jsx)("textarea", {
                                                    className: "rp-rsvp__textarea",
                                                    rows: 4,
                                                    value: z,
                                                    onChange: e => M(e.target.value),
                                                    placeholder: "Blessings for the couple"
                                                })]
                                            })]
                                        }), R && (0, r.jsx)("p", {
                                            style: {
                                                color: "#c53030",
                                                fontSize: "0.9rem",
                                                textAlign: "center"
                                            },
                                            children: R
                                        }), null !== f && (0, r.jsx)("div", {
                                            style: {
                                                display: "flex",
                                                justifyContent: "center"
                                            },
                                            children: (0, r.jsx)("button", {
                                                type: "submit",
                                                className: "rp-rsvp__submit rp-font-label",
                                                disabled: !b.trim() || null === f || P || !0 === f && !g && 0 === T.length,
                                                children: P ? "Sending..." : "Send RSVP"
                                            })
                                        })]
                                    }) : (0, r.jsxs)(r.Fragment, {
                                        children: [(0, r.jsxs)("label", {
                                            className: "rp-rsvp__field rp-font-label",
                                            children: ["Your Name", (0, r.jsx)("input", {
                                                className: "rp-rsvp__input",
                                                value: b,
                                                onChange: e => j(e.target.value),
                                                placeholder: "Enter your name",
                                                required: !0
                                            })]
                                        }), !0 === f && (0, r.jsxs)(r.Fragment, {
                                            children: [B && (0, r.jsxs)("div", {
                                                className: "rp-rsvp__field rp-font-label",
                                                children: ["Events You'll Attend", (0, r.jsx)("div", {
                                                    className: "rp-rsvp__events",
                                                    children: y.map(e => {
                                                        let n = T.includes(e.id);
                                                        return (0, r.jsxs)("label", {
                                                            className: "rp-rsvp__event-item".concat(n ? " is-selected" : ""),
                                                            children: [(0, r.jsx)("input", {
                                                                type: "checkbox",
                                                                checked: n,
                                                                onChange: () => J(e.id),
                                                                className: "rp-rsvp__event-check"
                                                            }), (0, r.jsx)("span", {
                                                                className: "rp-rsvp__event-tick",
                                                                "aria-hidden": "true",
                                                                children: n && (0, r.jsx)("svg", {
                                                                    width: "8",
                                                                    height: "6",
                                                                    viewBox: "0 0 10 8",
                                                                    fill: "none",
                                                                    children: (0, r.jsx)("path", {
                                                                        d: "M1 4L3.8 7L9 1",
                                                                        stroke: "#1a0e00",
                                                                        strokeWidth: "2",
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round"
                                                                    })
                                                                })
                                                            }), (0, r.jsx)("span", {
                                                                className: "rp-rsvp__event-name",
                                                                children: e.name
                                                            }), e.date && (0, r.jsx)("span", {
                                                                className: "rp-rsvp__event-date",
                                                                children: e.date
                                                            })]
                                                        }, e.id)
                                                    })
                                                })]
                                            }), (0, r.jsxs)("div", {
                                                className: "rp-rsvp__guest-row",
                                                children: [(0, r.jsxs)("label", {
                                                    className: "rp-rsvp__field rp-font-label",
                                                    children: ["Adults", (0, r.jsx)("select", {
                                                        className: "rp-rsvp__select",
                                                        value: w,
                                                        onChange: e => N(e.target.value),
                                                        children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                }), (0, r.jsxs)("label", {
                                                    className: "rp-rsvp__field rp-font-label",
                                                    children: ["Children", (0, r.jsx)("select", {
                                                        className: "rp-rsvp__select",
                                                        value: k,
                                                        onChange: e => C(e.target.value),
                                                        children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                })]
                                            }), m && (0, r.jsxs)("div", {
                                                className: "rp-rsvp__field rp-font-label",
                                                children: ["Do you need accommodation suggestions?", (0, r.jsxs)("div", {
                                                    className: "rp-rsvp__attendance rp-rsvp__attendance--compact",
                                                    children: [(0, r.jsx)("button", {
                                                        type: "button",
                                                        className: "rp-rsvp__attendance-btn".concat(!0 === A ? " is-active" : ""),
                                                        onClick: () => S(!0),
                                                        children: "Yes"
                                                    }), (0, r.jsx)("button", {
                                                        type: "button",
                                                        className: "rp-rsvp__attendance-btn".concat(!1 === A ? " is-active" : ""),
                                                        onClick: () => S(!1),
                                                        children: "No"
                                                    })]
                                                })]
                                            })]
                                        }), (0, r.jsxs)("label", {
                                            className: "rp-rsvp__field rp-font-label",
                                            children: ["Message", (0, r.jsx)("textarea", {
                                                className: "rp-rsvp__textarea",
                                                rows: 4,
                                                value: z,
                                                onChange: e => M(e.target.value),
                                                placeholder: "Blessings for the couple"
                                            })]
                                        }), R && (0, r.jsx)("p", {
                                            style: {
                                                color: "#c53030",
                                                fontSize: "0.9rem",
                                                textAlign: "center"
                                            },
                                            children: R
                                        }), (0, r.jsxs)("div", {
                                            className: "rp-rsvp__actions",
                                            children: [(0, r.jsx)("button", {
                                                type: "submit",
                                                className: "rp-rsvp__submit rp-font-label",
                                                disabled: !b.trim() || null === f || P || m && !0 === f && null === A,
                                                children: P ? "Sending..." : "Send RSVP"
                                            }), !_ && (0, r.jsx)("button", {
                                                type: "button",
                                                className: "rp-rsvp__whatsapp rp-font-label",
                                                onClick: Q,
                                                children: "Share on WhatsApp"
                                            })]
                                        })]
                                    })]
                                })
                            })]
                        })]
                    })]
                })
            }
            var J = t(12460);

            function X() {
                let e = (0, a.useRef)(null),
                    [n, t] = (0, a.useState)(!1),
                    {
                        coupleDetails: i,
                        weddingDetails: o,
                        venue: l,
                        shareCalendar: d
                    } = (0, s.d)(),
                    h = (null == i ? void 0 : i.groomFirstName) || "Aarav",
                    g = (null == i ? void 0 : i.brideFirstName) || "Mira";
                (0, m.Sb)(null == o ? void 0 : o.weddingDate, "short") || null == o || o.weddingDateDisplay;
                let _ = (null == o ? void 0 : o.weddingTime) || "09:00";
                (0, p.L)(() => {
                    let n = {
                        trigger: e.current,
                        start: "top 84%",
                        toggleActions: "play none none none"
                    };
                    c.Ay.from(".rp-share__title", {
                        scrollTrigger: n,
                        y: 24,
                        opacity: 0,
                        duration: .8,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-share__subtitle", {
                        scrollTrigger: n,
                        y: 18,
                        opacity: 0,
                        duration: .7,
                        delay: .12
                    }), c.Ay.from(".rp-share__divider-img", {
                        scrollTrigger: n,
                        scaleX: 0,
                        opacity: 0,
                        duration: .9,
                        delay: .18,
                        ease: "power2.out"
                    }), c.Ay.from(".rp-share__btn", {
                        scrollTrigger: n,
                        y: 30,
                        opacity: 0,
                        duration: .7,
                        stagger: .1,
                        delay: .25,
                        ease: "power3.out"
                    })
                }, {
                    scope: e
                });
                let v = async () => {
                    let e = window.location.href;
                    (0, J.s)({
                        event_type: "copy_link",
                        payload: {
                            url: e
                        }
                    });
                    try {
                        await navigator.clipboard.writeText(e)
                    } catch (t) {
                        let n = document.createElement("input");
                        n.value = e, document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n)
                    }
                    t(!0), setTimeout(() => t(!1), 2400)
                };
                return (0, r.jsxs)("section", {
                    className: "rp-share rp-section",
                    ref: e,
                    children: [(0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1200,
                        height: 1200,
                        className: "rp-share__jali"
                    }), (0, r.jsxs)("div", {
                        className: "rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-share__pretitle rp-font-label",
                            children: "Spread The Joy"
                        }), (0, r.jsx)("h2", {
                            className: "rp-share__title rp-font-heading",
                            children: "Share This Invitation"
                        }), (0, r.jsx)("p", {
                            className: "rp-share__subtitle rp-font-serif",
                            children: "Let your loved ones know about our special day"
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 760,
                            height: 58,
                            className: "rp-share__divider-img"
                        }), (0, r.jsxs)("div", {
                            className: "rp-share__grid",
                            children: [(0, r.jsxs)("button", {
                                type: "button",
                                className: "rp-share__btn rp-share__btn--whatsapp",
                                onClick: () => {
                                    let e = (null == d ? void 0 : d.whatsappMessage) || "You're invited to ".concat(h, " & ").concat(g, "'s wedding!"),
                                        n = "".concat(window.location.origin).concat(window.location.pathname);
                                    (0, J.s)({
                                        event_type: "share_whatsapp",
                                        payload: {
                                            url: n
                                        }
                                    });
                                    let t = "https://wa.me/?text=".concat(encodeURIComponent("".concat(e, "\n\n").concat(n)));
                                    window.open(t, "_blank", "noopener,noreferrer")
                                },
                                children: [(0, r.jsx)("svg", {
                                    className: "rp-share__icon",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: (0, r.jsx)("path", {
                                        d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                    })
                                }), (0, r.jsx)("span", {
                                    className: "rp-share__label",
                                    children: "WhatsApp"
                                })]
                            }), (0, r.jsxs)("button", {
                                type: "button",
                                className: "rp-share__btn rp-share__btn--calendar",
                                onClick: () => {
                                    (0, J.s)({
                                        event_type: "share_calendar",
                                        payload: {
                                            wedding_date: null == o ? void 0 : o.weddingDate
                                        }
                                    });
                                    let e = (null == d ? void 0 : d.calendarTitle) || "".concat(h, " & ").concat(g, "'s Wedding"),
                                        n = (null == d ? void 0 : d.calendarDescription) || "Wedding celebration of ".concat(h, " & ").concat(g),
                                        t = l ? "".concat(l.venueName, ", ").concat(l.venueAddress) : (null == o ? void 0 : o.venueCity) || "",
                                        {
                                            hours: r,
                                            minutes: a
                                        } = (0, m.vh)(_),
                                        s = (0, m.Y5)(null == o ? void 0 : o.weddingDate, r, a),
                                        i = (0, m.Y5)(null == o ? void 0 : o.weddingDate, (r + 10) % 24, a),
                                        c = new Blob([
                                            ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MyShaadhiLink//Wedding//EN", "BEGIN:VEVENT", "DTSTART:".concat(s), "DTEND:".concat(i), "SUMMARY:".concat(e), "DESCRIPTION:".concat(n), "LOCATION:".concat(t), "STATUS:CONFIRMED", "END:VEVENT", "END:VCALENDAR"].join("\r\n")
                                        ], {
                                            type: "text/calendar;charset=utf-8"
                                        }),
                                        p = document.createElement("a");
                                    p.href = URL.createObjectURL(c), p.download = "".concat(h, "-").concat(g, "-wedding.ics"), p.click(), URL.revokeObjectURL(p.href)
                                },
                                children: [(0, r.jsxs)("svg", {
                                    className: "rp-share__icon",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.8",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: [(0, r.jsx)("rect", {
                                        x: "3",
                                        y: "4",
                                        width: "18",
                                        height: "18",
                                        rx: "2",
                                        ry: "2"
                                    }), (0, r.jsx)("line", {
                                        x1: "16",
                                        y1: "2",
                                        x2: "16",
                                        y2: "6"
                                    }), (0, r.jsx)("line", {
                                        x1: "8",
                                        y1: "2",
                                        x2: "8",
                                        y2: "6"
                                    }), (0, r.jsx)("line", {
                                        x1: "3",
                                        y1: "10",
                                        x2: "21",
                                        y2: "10"
                                    }), (0, r.jsx)("line", {
                                        x1: "10",
                                        y1: "14",
                                        x2: "14",
                                        y2: "14"
                                    }), (0, r.jsx)("line", {
                                        x1: "12",
                                        y1: "12",
                                        x2: "12",
                                        y2: "16"
                                    })]
                                }), (0, r.jsx)("span", {
                                    className: "rp-share__label",
                                    children: "Add to Calendar"
                                })]
                            }), (0, r.jsxs)("button", {
                                type: "button",
                                className: "rp-share__btn rp-share__btn--copy",
                                onClick: v,
                                children: [(0, r.jsx)("svg", {
                                    className: "rp-share__icon",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.8",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: n ? (0, r.jsx)("polyline", {
                                        points: "20 6 9 17 4 12"
                                    }) : (0, r.jsxs)(r.Fragment, {
                                        children: [(0, r.jsx)("path", {
                                            d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                                        }), (0, r.jsx)("path", {
                                            d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                                        })]
                                    })
                                }), (0, r.jsx)("span", {
                                    className: "rp-share__label",
                                    children: n ? "Link Copied!" : "Copy Link"
                                })]
                            })]
                        })]
                    })]
                })
            }

            function Q() {
                var e, n, t, i;
                let o = (0, a.useRef)(null),
                    {
                        coupleDetails: l,
                        weddingDetails: d,
                        gallery: h,
                        slug: g,
                        brideFirst: _
                    } = (0, s.d)(),
                    v = null != (t = ({
                        "pavan-akhila-weeding-invitation": ["+1 404 997 9559", "+1 (940) 977-3310"]
                    })[g]) ? t : [],
                    y = (0, m.GP)(h),
                    f = y.length > 0 ? y[y.length - 1] : "/assets/royal-premium/ext-mehndi-hands.jpg",
                    x = (null == l || null == (e = l.groomFirstName) ? void 0 : e.trim()) || "Aarav",
                    b = (null == l || null == (n = l.brideFirstName) ? void 0 : n.trim()) || "Mira",
                    j = (0, m.Sb)(null == d ? void 0 : d.weddingDate, "short") || (null == d ? void 0 : d.weddingDateDisplay) || "Soon",
                    w = null != (i = ({
                        "saideep-sushma-wedding-invitation": "#TheSSsaga",
                        "aditya-rithika-wedding-invitation": "#AdityaRithikaWedding",
                        "aditya-rithika-wedding-invitation-2": "#AdityaRithikaWedding"
                    })[g]) ? i : "#".concat(x).concat(b, "Wedding");
                return (0, p.L)(() => {
                    c.Ay.from(".rp-footer__content > *", {
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 84%",
                            toggleActions: "play none none none"
                        },
                        y: 25,
                        opacity: 0,
                        duration: .7,
                        stagger: .1,
                        ease: "power3.out"
                    }), c.Ay.from(".rp-footer__names", {
                        scrollTrigger: {
                            trigger: o.current,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        },
                        scale: .85,
                        duration: 1,
                        ease: "power2.out"
                    })
                }, {
                    scope: o
                }), (0, r.jsxs)("footer", {
                    className: "rp-footer rp-section",
                    ref: o,
                    children: [(0, r.jsx)(u.default, {
                        src: f,
                        alt: "",
                        width: 1600,
                        height: 1100,
                        className: "rp-footer__photo"
                    }), (0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1200,
                        height: 1200,
                        className: "rp-footer__jali"
                    }), (0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/ornate-divider.svg",
                        alt: "",
                        width: 760,
                        height: 58,
                        className: "rp-footer__divider"
                    }), (0, r.jsxs)("div", {
                        className: "rp-footer__content rp-container",
                        children: [(0, r.jsx)("p", {
                            className: "rp-footer__label rp-font-label",
                            children: "With Gratitude"
                        }), (0, r.jsxs)("h2", {
                            className: "rp-footer__names rp-font-script",
                            children: [x, " ", (0, r.jsx)("span", {
                                className: "rp-footer__amp",
                                children: "&"
                            }), " ", b]
                        }), (0, r.jsx)("p", {
                            className: "rp-footer__date rp-font-label",
                            children: j
                        }), (0, r.jsx)("p", {
                            className: "rp-footer__hash rp-font-ui",
                            children: w
                        }), v.length > 0 && (0, r.jsxs)("div", {
                            className: "rp-footer__contact",
                            children: [(0, r.jsx)("p", {
                                className: "rp-footer__contact-label rp-font-label",
                                children: "For more details or queries"
                            }), (0, r.jsx)("ul", {
                                className: "rp-footer__contact-list rp-font-ui",
                                children: v.map(e => (0, r.jsx)("li", {
                                    children: (0, r.jsx)("a", {
                                        href: "tel:".concat(e.replace(/[^+\d]/g, "")),
                                        children: e
                                    })
                                }, e))
                            })]
                        })]
                    }), (0, r.jsxs)("a", {
                        href: "https://myshaadhilink.in",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "rp-footer__brand",
                        children: [(0, r.jsx)("span", {
                            className: "rp-footer__brand-text",
                            children: "This invitation is made by"
                        }), (0, r.jsx)("span", {
                            className: "rp-footer__brand-name",
                            children: "MyShaadhiLink"
                        })]
                    })]
                })
            }

            function $(e) {
                let {
                    count: n = 16
                } = e, t = (0, a.useRef)([]);
                t.current = [], (0, a.useEffect)(() => {
                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                    let e = [],
                        n = c.Ay.utils.random,
                        r = () => {
                            let e = window.innerWidth,
                                r = window.innerHeight;
                            t.current.forEach(t => {
                                c.Ay.set(t, {
                                    x: n(-24, e + 24),
                                    y: n(-r, -80),
                                    opacity: n(.25, .85),
                                    scale: n(.45, 1.1),
                                    rotate: n(-40, 40)
                                })
                            })
                        };
                    r(), t.current.forEach(t => {
                        let r = n(8, 15),
                            a = n(-120, 120),
                            s = n(120, 420),
                            i = n(0, 8),
                            o = c.Ay.to(t, {
                                y: () => window.innerHeight + 180,
                                x: "+=".concat(a),
                                rotate: "+=".concat(s),
                                ease: "none",
                                duration: r,
                                delay: i,
                                repeat: -1,
                                repeatRefresh: !0,
                                onRepeat: () => {
                                    c.Ay.set(t, {
                                        y: -100,
                                        x: n(-24, window.innerWidth + 24),
                                        opacity: n(.25, .85),
                                        scale: n(.45, 1.1),
                                        rotate: n(-60, 60)
                                    })
                                }
                            });
                        e.push(o)
                    });
                    let a = () => r();
                    return window.addEventListener("resize", a), () => {
                        window.removeEventListener("resize", a), e.forEach(e => e.kill())
                    }
                }, [n]);
                let s = e => {
                    e && t.current.push(e)
                };
                return (0, r.jsx)("div", {
                    className: "rp-rain",
                    "aria-hidden": "true",
                    children: Array.from({
                        length: n
                    }, (e, n) => (0, r.jsx)("div", {
                        className: "rp-rain__petal",
                        ref: s,
                        children: (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/petal.svg",
                            alt: "",
                            width: 38,
                            height: 38,
                            className: "rp-rain__petal-img",
                            priority: n < 4
                        })
                    }, n))
                })
            }

            function Z(e) {
                let {
                    groomName: n,
                    brideName: t,
                    coverPhoto: s,
                    eyebrow: i,
                    onOpen: o
                } = e, l = (0, a.useRef)(null), [d, m] = (0, a.useState)(!1);
                (0, p.L)(() => {
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "power2.out"
                        }
                    });
                    e.from(".rp-entry__glow", {
                        scale: .6,
                        opacity: 0,
                        duration: 1.2
                    }), e.from(".rp-entry__mandala", {
                        scale: .7,
                        opacity: 0,
                        rotate: -12,
                        duration: 1.1
                    }, "-=0.7"), e.from(".rp-entry__eyebrow", {
                        y: 12,
                        opacity: 0,
                        duration: .7
                    }, "-=0.5"), e.from(".rp-entry__title", {
                        y: 14,
                        opacity: 0,
                        duration: .65
                    }, "-=0.4"), e.from(".rp-entry__names", {
                        y: 24,
                        opacity: 0,
                        scale: .95,
                        duration: .85
                    }, "-=0.3"), e.from(".rp-entry__ornament", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .7
                    }, "-=0.3"), e.from(".rp-entry__cta", {
                        y: 18,
                        opacity: 0,
                        duration: .65
                    }, "-=0.25"), c.Ay.to(".rp-entry__mandala", {
                        rotate: 4,
                        duration: 6,
                        ease: "sine.inOut",
                        yoyo: !0,
                        repeat: -1
                    })
                }, {
                    scope: l
                });
                let h = (0, a.useCallback)(() => {
                    let e = "#d9a34b",
                        n = "#fff4da",
                        t = "#f5d99d";
                    (0, V.default)({
                        particleCount: 80,
                        spread: 90,
                        startVelocity: 42,
                        origin: {
                            x: .5,
                            y: .5
                        },
                        colors: [e, n, t, "#cc9448"],
                        shapes: ["circle"],
                        gravity: .6,
                        scalar: 1.1,
                        ticks: 120,
                        zIndex: 200
                    }), setTimeout(() => {
                        (0, V.default)({
                            particleCount: 40,
                            angle: 60,
                            spread: 55,
                            startVelocity: 35,
                            origin: {
                                x: .25,
                                y: .55
                            },
                            colors: [e, t, n],
                            shapes: ["circle"],
                            gravity: .7,
                            scalar: .9,
                            ticks: 100,
                            zIndex: 200
                        })
                    }, 100), setTimeout(() => {
                        (0, V.default)({
                            particleCount: 40,
                            angle: 120,
                            spread: 55,
                            startVelocity: 35,
                            origin: {
                                x: .75,
                                y: .55
                            },
                            colors: [e, t, n],
                            shapes: ["circle"],
                            gravity: .7,
                            scalar: .9,
                            ticks: 100,
                            zIndex: 200
                        })
                    }, 150)
                }, []);
                return (0, r.jsxs)("div", {
                    className: "rp-entry",
                    ref: l,
                    children: [null !== s && (0, r.jsx)(u.default, {
                        src: s || "/assets/royal-premium/ext-couple-hero.jpg",
                        alt: "",
                        width: 1920,
                        height: 2400,
                        sizes: "100vw",
                        quality: 92,
                        className: "rp-entry__photo",
                        priority: !0
                    }), (0, r.jsx)("div", {
                        className: "rp-entry__veil"
                    }), (0, r.jsx)(u.default, {
                        src: "/assets/royal-premium/jali-pattern.svg",
                        alt: "",
                        width: 1200,
                        height: 1200,
                        className: "rp-entry__jali"
                    }), (0, r.jsx)("div", {
                        className: "rp-entry__glow"
                    }), (0, r.jsx)("div", {
                        className: "rp-entry__flash"
                    }), (0, r.jsxs)("div", {
                        className: "rp-entry__content",
                        children: [i && (0, r.jsx)("p", {
                            className: "rp-entry__eyebrow rp-font-script",
                            children: i
                        }), (0, r.jsx)("p", {
                            className: "rp-entry__title rp-font-label",
                            children: "The Wedding Celebration"
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/mandala-bloom.svg",
                            alt: "",
                            width: 310,
                            height: 310,
                            className: "rp-entry__mandala",
                            priority: !0
                        }), (0, r.jsxs)("h1", {
                            className: "rp-entry__names rp-font-script",
                            children: [n, " ", (0, r.jsx)("span", {
                                className: "rp-entry__amp",
                                children: "&"
                            }), " ", t]
                        }), (0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/ornate-divider.svg",
                            alt: "",
                            width: 300,
                            height: 34,
                            className: "rp-entry__ornament"
                        }), (0, r.jsx)("button", {
                            className: "rp-entry__cta rp-font-label",
                            onClick: () => {
                                if (d || !l.current) return;
                                m(!0);
                                let e = l.current,
                                    n = c.Ay.timeline({
                                        onComplete: () => {
                                            o()
                                        }
                                    });
                                n.to(".rp-entry__cta", {
                                    scale: .9,
                                    duration: .12,
                                    ease: "power2.in"
                                }), n.to(".rp-entry__cta", {
                                    scale: 1.15,
                                    opacity: 0,
                                    duration: .3,
                                    ease: "power2.out"
                                }), n.to(".rp-entry__eyebrow, .rp-entry__title, .rp-entry__ornament", {
                                    y: -40,
                                    opacity: 0,
                                    stagger: .04,
                                    duration: .4,
                                    ease: "power3.in"
                                }, "-=0.15"), n.to(".rp-entry__names", {
                                    scale: 1.12,
                                    opacity: 0,
                                    duration: .5,
                                    ease: "power2.in"
                                }, "<0.1"), n.to(".rp-entry__mandala", {
                                    scale: 6,
                                    rotate: 180,
                                    opacity: 0,
                                    duration: 1.2,
                                    ease: "power2.in"
                                }, "-=0.35"), n.to(".rp-entry__glow", {
                                    scale: 8,
                                    opacity: 1,
                                    duration: .8,
                                    ease: "power2.in"
                                }, "-=1.0"), n.call(h, [], "-=0.6"), n.to(".rp-entry__flash", {
                                    opacity: 1,
                                    duration: .35,
                                    ease: "power2.in"
                                }, "-=0.4"), n.to(e, {
                                    opacity: 0,
                                    duration: .5,
                                    ease: "power2.out"
                                })
                            },
                            children: "Open Invitation"
                        })]
                    })]
                })
            }

            function K(e) {
                let {
                    groomName: n,
                    brideName: t,
                    onOpen: s
                } = e, i = (0, a.useRef)(null), o = (0, a.useRef)(null), [l, d] = (0, a.useState)(!1);
                (0, p.L)(() => {
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "power2.out"
                        }
                    });
                    e.from(".re-glow", {
                        scale: .4,
                        opacity: 0,
                        duration: 1.3
                    }), e.from(".re-title", {
                        y: 10,
                        opacity: 0,
                        duration: .6
                    }, "-=0.8"), e.from(".re-envelope", {
                        y: 50,
                        opacity: 0,
                        duration: 1,
                        ease: "power3.out"
                    }, "-=0.6"), e.from(".re-names__person", {
                        y: 18,
                        opacity: 0,
                        stagger: .12,
                        duration: .7
                    }, "-=0.5"), e.from(".re-names__amp", {
                        opacity: 0,
                        duration: .4
                    }, "-=0.3"), e.from(".re-ornament", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .6
                    }, "-=0.3"), e.from(".re-hint", {
                        opacity: 0,
                        duration: .5
                    }, "-=0.15")
                }, {
                    scope: i
                });
                let m = (0, a.useCallback)(() => {
                        let e = "#d9a34b",
                            n = "#fff4da",
                            t = "#f5d99d";
                        (0, V.default)({
                            particleCount: 80,
                            spread: 90,
                            startVelocity: 40,
                            origin: {
                                x: .5,
                                y: .5
                            },
                            colors: [e, n, t, "#cc9448"],
                            shapes: ["circle"],
                            gravity: .6,
                            scalar: 1.1,
                            ticks: 120,
                            zIndex: 200
                        }), setTimeout(() => {
                            (0, V.default)({
                                particleCount: 38,
                                angle: 60,
                                spread: 55,
                                startVelocity: 32,
                                origin: {
                                    x: .2,
                                    y: .6
                                },
                                colors: [e, t, n],
                                gravity: .7,
                                ticks: 100,
                                zIndex: 200
                            })
                        }, 100), setTimeout(() => {
                            (0, V.default)({
                                particleCount: 38,
                                angle: 120,
                                spread: 55,
                                startVelocity: 32,
                                origin: {
                                    x: .8,
                                    y: .6
                                },
                                colors: [e, t, n],
                                gravity: .7,
                                ticks: 100,
                                zIndex: 200
                            })
                        }, 150)
                    }, []),
                    h = (0, a.useCallback)(() => {
                        if (l || !i.current) return;
                        d(!0);
                        let e = c.Ay.timeline({
                            onComplete: s
                        });
                        e.to(".re-env-flap", {
                            clipPath: "polygon(0% 0%, 100% 0%, 50% -160%)",
                            duration: .8,
                            ease: "power2.inOut"
                        }), e.to(".re-env-seal", {
                            y: -36,
                            opacity: 0,
                            duration: .45,
                            ease: "power2.in"
                        }, "<0.15"), e.call(() => {
                            var e;
                            null == (e = o.current) || e.classList.add("re-env-interior--lit")
                        }, [], "<0.3"), e.to(".re-glow", {
                            scale: 2.2,
                            opacity: 1.5,
                            duration: .7,
                            ease: "power2.out"
                        }, "-=0.35"), e.to(".re-title, .re-names__person, .re-names__amp, .re-ornament, .re-hint", {
                            y: -18,
                            opacity: 0,
                            stagger: .04,
                            duration: .38,
                            ease: "power2.in"
                        }, "<"), e.call(m, [], "-=0.25"), e.to(".re-flash", {
                            opacity: 1,
                            duration: .4,
                            ease: "power2.in"
                        }, "-=0.15"), e.to(i.current, {
                            opacity: 0,
                            duration: .65,
                            ease: "power2.out"
                        })
                    }, [l, s, m]);
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .re-overlay {\n    position: fixed;\n    inset: 0;\n    z-index: 70;\n    overflow: hidden;\n    display: grid;\n    place-items: center;\n    background: #160923;\n    cursor: pointer;\n    -webkit-tap-highlight-color: transparent;\n    user-select: none;\n  }\n\n  .re-jali {\n    position: absolute;\n    inset: -20%;\n    width: 140%;\n    height: 140%;\n    object-fit: cover;\n    opacity: 0.1;\n    animation: re-rotate 42s linear infinite;\n    pointer-events: none;\n  }\n\n  @keyframes re-rotate {\n    to { transform: rotate(360deg); }\n  }\n\n  .re-glow {\n    position: absolute;\n    width: min(130vw, 720px);\n    height: min(130vw, 720px);\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    border-radius: 50%;\n    background: radial-gradient(circle, rgba(217, 163, 75, 0.13) 0%, rgba(90, 30, 55, 0.06) 50%, transparent 70%);\n    pointer-events: none;\n  }\n\n  /* ── Content column ── */\n  .re-content {\n    position: relative;\n    z-index: 2;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: clamp(1rem, 4vw, 1.75rem);\n    padding: 1rem;\n  }\n\n  /* ── Title above envelope ── */\n  .re-title {\n    font-family: var(--rp-font-cinzel, serif);\n    font-size: clamp(0.55rem, 2vw, 0.7rem);\n    letter-spacing: 0.3em;\n    text-transform: uppercase;\n    color: rgba(245, 217, 157, 0.5);\n    margin: 0;\n    text-align: center;\n  }\n\n  /* ── Envelope shell ── */\n  .re-envelope {\n    position: relative;\n    width: min(88vw, 340px);\n    aspect-ratio: 1.5 / 1;\n    filter: drop-shadow(0 28px 56px rgba(0, 0, 0, 0.85));\n  }\n\n  /* Envelope body — dark maroon card */\n  .re-env-body {\n    position: absolute;\n    inset: 0;\n    background: linear-gradient(160deg, #2e1335 0%, #1a0c27 55%, #2e1335 100%);\n    border: 1px solid rgba(217, 163, 75, 0.38);\n    border-radius: 3px;\n    overflow: hidden;\n  }\n\n  /* Subtle light bloom inside the envelope (reveals when flap opens) */\n  .re-env-interior {\n    position: absolute;\n    inset: 0;\n    background: radial-gradient(ellipse at 50% 40%, rgba(217,163,75,0.0) 0%, transparent 70%);\n    transition: background 0.3s ease;\n  }\n\n  .re-env-interior--lit {\n    background: radial-gradient(ellipse at 50% 40%, rgba(217,163,75,0.14) 0%, transparent 70%);\n  }\n\n  /* Fold lines — bottom V */\n  .re-env-fold-bottom {\n    position: absolute;\n    bottom: 0; left: 0; right: 0; top: 0;\n    background:\n      linear-gradient(134deg, transparent calc(50% - 0.5px), rgba(217,163,75,0.2) calc(50% - 0.5px) calc(50% + 0.5px), transparent calc(50% + 0.5px)),\n      linear-gradient(226deg, transparent calc(50% - 0.5px), rgba(217,163,75,0.2) calc(50% - 0.5px) calc(50% + 0.5px), transparent calc(50% + 0.5px));\n    pointer-events: none;\n  }\n\n  /* ── Flap — upper triangle ── */\n  .re-env-flap {\n    position: absolute;\n    top: 0; left: 0;\n    width: 100%;\n    height: 52%;\n    background: linear-gradient(170deg, #3d1b42 0%, #27102e 100%);\n    clip-path: polygon(0% 0%, 100% 0%, 50% 100%);\n    transform-origin: top center;\n    z-index: 3;\n  }\n\n  /* Gold trim line along the diagonal edges */\n  .re-env-flap::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    clip-path: polygon(0% 0%, 2px 0%, calc(50% + 1px) 100%, calc(50% - 1px) 100%, 0% 0%);\n    background: rgba(217, 163, 75, 0.35);\n    pointer-events: none;\n  }\n\n  /* ── Wax seal ── */\n  .re-env-seal {\n    position: absolute;\n    top: 52%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    width: clamp(44px, 13vw, 54px);\n    height: clamp(44px, 13vw, 54px);\n    border-radius: 50%;\n    background:\n      radial-gradient(circle at 35% 32%, #fde8a8 0%, #d9a34b 42%, #a0692a 100%);\n    box-shadow:\n      0 4px 18px rgba(0, 0, 0, 0.6),\n      0 0 0 1.5px rgba(245, 217, 157, 0.45),\n      0 0 0 3px rgba(217, 163, 75, 0.15);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 4;\n    font-family: var(--rp-font-great-vibes, serif);\n    font-size: clamp(0.85rem, 3vw, 1.05rem);\n    color: #2c1232;\n    letter-spacing: -0.03em;\n    line-height: 1;\n  }\n\n  /* ── Couple names ── */\n  .re-names {\n    text-align: center;\n    line-height: 1;\n  }\n\n  .re-names__person {\n    display: block;\n    font-family: var(--rp-font-great-vibes, serif);\n    font-size: clamp(2rem, 9.5vw, 3.3rem);\n    color: #f5d99d;\n    margin: 0;\n    text-shadow: 0 8px 28px rgba(0, 0, 0, 0.55);\n  }\n\n  .re-names__amp {\n    display: block;\n    font-family: var(--rp-font-cinzel, serif);\n    font-size: clamp(0.6rem, 2.5vw, 0.75rem);\n    letter-spacing: 0.35em;\n    text-transform: uppercase;\n    color: rgba(217, 163, 75, 0.65);\n    margin: 0.4rem 0;\n  }\n\n  /* Ornament divider */\n  .re-ornament {\n    width: min(55vw, 200px);\n    height: auto;\n    opacity: 0.65;\n  }\n\n  /* ── Tap hint ── */\n  .re-hint {\n    font-family: var(--rp-font-cinzel, sans-serif);\n    font-size: clamp(0.52rem, 1.8vw, 0.62rem);\n    letter-spacing: 0.28em;\n    text-transform: uppercase;\n    color: rgba(245, 217, 157, 0.4);\n    animation: re-hint-pulse 2.6s ease-in-out infinite;\n    margin: 0;\n  }\n\n  @keyframes re-hint-pulse {\n    0%, 100% { opacity: 0.4; }\n    50% { opacity: 0.85; }\n  }\n\n  /* ── Flash overlay ── */\n  .re-flash {\n    position: absolute;\n    inset: 0;\n    z-index: 6;\n    opacity: 0;\n    pointer-events: none;\n    background: radial-gradient(\n      ellipse at center,\n      rgba(245, 217, 157, 0.72) 0%,\n      rgba(44, 18, 50, 0.95) 65%\n    );\n  }\n"
                        }
                    }), (0, r.jsxs)("div", {
                        ref: i,
                        className: "re-overlay",
                        onClick: h,
                        children: [(0, r.jsx)(u.default, {
                            src: "/assets/royal-premium/jali-pattern.svg",
                            alt: "",
                            width: 1200,
                            height: 1200,
                            className: "re-jali"
                        }), (0, r.jsx)("div", {
                            className: "re-glow"
                        }), (0, r.jsx)("div", {
                            className: "re-flash"
                        }), (0, r.jsxs)("div", {
                            className: "re-content",
                            children: [(0, r.jsx)("p", {
                                className: "re-title",
                                children: "Wedding Invitation"
                            }), (0, r.jsxs)("div", {
                                className: "re-envelope",
                                children: [(0, r.jsxs)("div", {
                                    className: "re-env-body",
                                    children: [(0, r.jsx)("div", {
                                        ref: o,
                                        className: "re-env-interior"
                                    }), (0, r.jsx)("div", {
                                        className: "re-env-fold-bottom"
                                    })]
                                }), (0, r.jsx)("div", {
                                    className: "re-env-flap"
                                }), (0, r.jsx)("div", {
                                    className: "re-env-seal",
                                    children: "R&V"
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "re-names",
                                children: [(0, r.jsx)("span", {
                                    className: "re-names__person",
                                    children: n
                                }), (0, r.jsx)("span", {
                                    className: "re-names__amp",
                                    children: "&"
                                }), (0, r.jsx)("span", {
                                    className: "re-names__person",
                                    children: t
                                })]
                            }), (0, r.jsx)(u.default, {
                                src: "/assets/royal-premium/ornate-divider.svg",
                                alt: "",
                                width: 200,
                                height: 24,
                                className: "re-ornament"
                            }), (0, r.jsx)("p", {
                                className: "re-hint",
                                children: "Tap to open"
                            })]
                        })]
                    })]
                })
            }

            function ee(e) {
                let {
                    isPlaying: n,
                    onToggle: t,
                    disabled: a
                } = e;
                return (0, r.jsxs)("button", {
                    type: "button",
                    className: "rp-music".concat(n ? " rp-music--playing" : ""),
                    onClick: t,
                    disabled: a,
                    children: [(0, r.jsx)("span", {
                        className: "rp-music__icon",
                        "aria-hidden": "true",
                        children: "♪"
                    }), (0, r.jsx)("span", {
                        className: "rp-music__text rp-font-label",
                        children: n ? "Sound On" : "Sound Off"
                    })]
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            var en = t(79606),
                et = t(15639),
                er = t.n(et),
                ea = t(11343),
                es = t.n(ea),
                ei = t(28252),
                eo = t.n(ei),
                el = t(53646),
                ec = t.n(el),
                ed = t(6110),
                ep = t.n(ed);

            function eu(e) {
                var n, t, p, u, y;
                let {
                    invitation: f,
                    guestName: x,
                    embed: b = !1,
                    demo: j = !1
                } = e, {
                    coupleDetails: w,
                    sectionVisibility: N,
                    backgroundMusic: C,
                    gallery: A
                } = f, S = (0, m.GP)(A), L = "chaitanya-sailalitha-wedding-invitation" === f.slug, z = "bhanu-sriram-anusha-wedding-invitation" === f.slug, E = "aditya-rithika-wedding-invitation" === f.slug, P = "aditya-rithika-wedding-invitation-2" === f.slug, W = E || P, R = "ajay-mounika-wedding-invitation" === f.slug, I = "rohith-veda-sri-wedding-invitation" === f.slug, G = "laxmikanth-manisha-wedding-invitation" === f.slug, V = "sai-sundhar-teja-weds-nikitha-wedding-invitation" === f.slug, q = "srivatsan-anisha-wedding-invitation" === f.slug, U = W ? null : S[0] || (z ? "/assets/royal-premium/bhanu-sriram-family.jpg" : void 0), O = (0, a.useRef)(null), Y = (0, a.useRef)(null), J = (0, a.useRef)(!1), [et, ea] = (0, a.useState)(b), [ei, el] = (0, a.useState)(!1), ed = (null == w || null == (n = w.groomFirstName) ? void 0 : n.trim()) || "Aarav", eu = (null == w || null == (t = w.brideFirstName) ? void 0 : t.trim()) || "Mira", em = f.brideFirst ? eu : ed, eh = f.brideFirst ? ed : eu, eg = b ? null : null != (y = null == C || null == (u = C.musicFile) || null == (p = u.node) ? void 0 : p.mediaItemUrl) ? y : null, e_ = "".concat(er().variable, " ").concat(es().variable, " ").concat(eo().variable, " ").concat(ec().variable, " ").concat(ep().variable);
                (0, a.useEffect)(() => {
                    if (!eg || b) return;
                    let e = new Audio(eg);
                    return e.loop = !0, e.volume = .5, e.onplay = () => el(!0), e.onpause = () => el(!1), Y.current = e, () => {
                        e.pause(), e.src = "", Y.current = null
                    }
                }, [eg, b]);
                let ev = (0, a.useCallback)(() => {
                        var e;
                        null == (e = Y.current) || e.play().catch(() => {}), ea(!0)
                    }, []),
                    ey = (0, a.useCallback)(() => {
                        let e = Y.current;
                        e && (e.paused ? e.play().catch(() => {}) : e.pause(), J.current = !1)
                    }, []);
                (0, o._)({
                    shouldPause: () => !!Y.current && !Y.current.paused,
                    pause: () => {
                        var e;
                        return null == (e = Y.current) ? void 0 : e.pause()
                    },
                    resume: () => {
                        var e;
                        null == (e = Y.current) || e.play().catch(() => {})
                    }
                });
                let ef = (0, a.useCallback)(() => {
                        let e = Y.current;
                        e && !e.paused && (e.pause(), J.current = !0)
                    }, []),
                    ex = (0, a.useCallback)(() => {
                        if (J.current) {
                            var e;
                            null == (e = Y.current) || e.play().catch(() => {}), J.current = !1
                        }
                    }, []);
                return (0, a.useEffect)(() => {
                    et || window.scrollTo({
                        top: 0,
                        behavior: "auto"
                    })
                }, [et]), (0, a.useEffect)(() => {
                    let e = new l.default({
                        duration: 1.18,
                        easing: e => 1 - Math.pow(1 - e, 3),
                        touchMultiplier: 1.24,
                        wheelMultiplier: .92
                    });
                    e.on("scroll", d.u.update);
                    let n = n => {
                        e.raf(1e3 * n)
                    };
                    c.Ay.ticker.add(n), c.Ay.ticker.lagSmoothing(0);
                    let t = () => {
                        requestAnimationFrame(() => d.u.refresh())
                    };
                    return t(), window.addEventListener("load", t), () => {
                        window.removeEventListener("load", t), c.Ay.ticker.remove(n), e.destroy()
                    }
                }, []), (0, r.jsx)(s.A, {
                    invitation: f,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: eg,
                        children: (0, r.jsxs)("div", {
                            ref: O,
                            className: "royal-premium ".concat(e_).concat(b ? " royal-premium--embed" : ""),
                            children: [b && (0, r.jsx)("style", {
                                children: "\n              html, body { scrollbar-width: none; -ms-overflow-style: none; overflow-x: hidden; }\n              html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n            "
                            }), R && (0, r.jsx)("style", {
                                children: '\n              .royal-premium {\n                --rp-font-great-vibes: "Monotype Corsiva", "Apple Chancery", "Zapf Chancery", cursive;\n              }\n              @media (max-width: 480px) {\n                .royal-premium .rp-hero__name {\n                  font-size: clamp(2rem, 12vw, 6rem);\n                }\n                .royal-premium .rp-hero__amp {\n                  font-size: clamp(1rem, 4.5vw, 2.7rem);\n                  margin-bottom: 0.4rem;\n                }\n                .royal-premium .rp-hero__names {\n                  gap: 0.2rem;\n                  padding: 0 0.5rem;\n                }\n                .royal-premium .rp-entry__names {\n                  font-size: clamp(1.6rem, 8.5vw, 4.3rem);\n                  padding: 0 1rem;\n                }\n              }\n            '
                            }), W && (0, r.jsx)("style", {
                                children: "\n              .royal-premium .rp-entry__names,\n              .royal-premium .rp-hero__name,\n              .royal-premium .rp-footer__names {\n                font-family: var(--rp-font-cormorant, serif);\n                font-style: italic;\n                font-weight: 600;\n              }\n              .royal-premium .rp-entry__names {\n                line-height: 1.0;\n                text-align: center;\n              }\n              .royal-premium .rp-entry__amp {\n                font-family: var(--rp-font-great-vibes, cursive);\n                font-style: normal;\n                font-weight: 400;\n                display: block;\n                font-size: clamp(2.4rem, 10vw, 4rem);\n                line-height: 1.1;\n                margin: 0.15em 0;\n              }\n              .royal-premium .rp-footer__amp {\n                font-family: var(--rp-font-great-vibes, cursive);\n                font-style: normal;\n                font-weight: 400;\n              }\n              .royal-premium .rp-hero__names {\n                align-items: baseline;\n                gap: 1.2rem;\n              }\n              .royal-premium .rp-hero__amp {\n                font-family: var(--rp-font-great-vibes, cursive);\n                font-size: clamp(2.2rem, 9vw, 4rem);\n                font-weight: 400;\n                margin-bottom: 0;\n                overflow: visible;\n              }\n            "
                            }), G && (0, r.jsx)("style", {
                                children: '\n              /* Mobile: shrink the entry / hero / footer names so the full\n                 couple name "Laxmikanth & Manisha" fits on one line and\n                 doesn\'t overflow the viewport. */\n              @media (max-width: 480px) {\n                .royal-premium .rp-entry__names {\n                  font-size: clamp(1.6rem, 7vw, 2.6rem);\n                  white-space: nowrap;\n                  padding: 0 0.5rem;\n                  line-height: 1;\n                }\n                .royal-premium .rp-entry__amp {\n                  font-size: 0.85em;\n                }\n                .royal-premium .rp-hero__name {\n                  font-size: clamp(2rem, 11vw, 4.5rem);\n                }\n                .royal-premium .rp-hero__amp {\n                  font-size: clamp(1.4rem, 5vw, 2.4rem);\n                }\n                .royal-premium .rp-hero__names {\n                  gap: 0.3rem;\n                  padding: 0 0.5rem;\n                }\n              }\n            '
                            }), !b && (0, r.jsx)($, {
                                count: 18
                            }), !et && !b && I && (0, r.jsx)(K, {
                                groomName: em,
                                brideName: eh,
                                onOpen: ev
                            }), !et && !b && !I && (0, r.jsx)(Z, {
                                groomName: em,
                                brideName: eh,
                                coverPhoto: U,
                                eyebrow: V ? "Kaila's Invitation" : void 0,
                                onOpen: ev
                            }), et && (0, r.jsxs)(r.Fragment, {
                                children: [(null == N ? void 0 : N.showHero) !== !1 && (0, r.jsx)(h, {
                                    guestName: x,
                                    coverPhoto: U
                                }), (W || (null == N ? void 0 : N.showCouple) !== !1) && (0, r.jsx)(_, {}), z && (0, r.jsx)(v, {
                                    label: "Together With Our Families",
                                    parentsName: "we joyfully invite you to share in the celebration of our wedding",
                                    photoSrc: "/assets/royal-premium/bhanu-sriram-family.jpg",
                                    photoAlt: "Sriram and Anusha with both families"
                                }), L && (0, r.jsx)(g, {
                                    nameFormal: "Sri Rottela Satyanarayana",
                                    relation: "Father of the Bride",
                                    epitaph: "Whose love and guidance light this day",
                                    photoSrc: "/assets/royal-premium/chaitanya-late-father.png",
                                    photoAlt: "In loving memory of Sri Rottela Satyanarayana"
                                }), (null == N ? void 0 : N.showEvents) !== !1 && (0, r.jsx)(k, {}), (null == N ? void 0 : N.showCountdown) !== !1 && (0, r.jsx)(T, {}), (null == N ? void 0 : N.showGallery) !== !1 && (0, r.jsx)(M, {}), (0, r.jsx)(D, {
                                    onVideoPlay: ef,
                                    onVideoPause: ex
                                }), W ? (0, r.jsxs)(r.Fragment, {
                                    children: [(null == N ? void 0 : N.showRsvp) !== !1 && (0, r.jsx)(H, {}), (0, r.jsx)(B, {}), (null == N ? void 0 : N.showVenue) !== !1 && (0, r.jsx)(F, {})]
                                }) : (0, r.jsxs)(r.Fragment, {
                                    children: [(null == N ? void 0 : N.showVenue) !== !1 && (0, r.jsx)(F, {}), (0, r.jsx)(B, {}), (null == N ? void 0 : N.showRsvp) !== !1 && (0, r.jsx)(H, {}), !q && (0, r.jsx)(X, {})]
                                }), (0, r.jsx)(Q, {})]
                            }), !b && (0, r.jsx)(ee, {
                                isPlaying: ei,
                                onToggle: ey,
                                disabled: !eg
                            }), !b && j && (0, r.jsx)(en.A, {
                                visible: et,
                                templateName: "Royal Premium",
                                price: "3,999"
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u)
        },
        58737: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => el
            });
            var r = t(95155);
            t(24685);
            var a = t(12115),
                s = t(19882),
                i = t(62994),
                o = t(15239),
                l = t(39957),
                c = t(47605),
                d = t(55580);

            function p(e) {
                let [n, t] = (0, a.useState)(!1);
                return n ? null : (0, r.jsx)(o.default, { ...e,
                    onError: () => t(!0)
                })
            }

            function u(e) {
                let {
                    guestName: n
                } = e, {
                    coupleDetails: t,
                    weddingDetails: i,
                    venue: o,
                    slug: u
                } = (0, s.d)(), m = (0, a.useRef)(null), h = (null == t ? void 0 : t.groomFirstName) || "Groom", g = (null == t ? void 0 : t.brideFirstName) || "Bride", _ = (null == i ? void 0 : i.weddingDateDisplay) || "", v = (null == i ? void 0 : i.venueCity) || "", y = (null == i ? void 0 : i.blessingText) || "", f = "praneeth-srathabdhi-wedding-invitation" === u, x = "rohith-sri-sai-wedding-invitation" === u, b = "sudheer-raveena-wedding-invitation" === u, j = "suchith-and-aishwarya-wedding-invitation" === u, w = "naveen-h-renuka-r-wedding-invitation" === u, N = "ca-phanitej-raja-vibha-b-g-wedding-invitation" === u, k = "sreeram-bhanu-priya-wedding-invitation" === u, C = "venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === u, A = (f || x) && (null == o ? void 0 : o.venueName) || v, S = h.replace(/ /g, "\xa0").split(""), T = g.replace(/ /g, "\xa0").split("");
                return (0, l.L)(() => {
                    let e = m.current;
                    if (!e) return;
                    c.Ay.set(".si-hero__toran", {
                        y: -60,
                        opacity: 0
                    }), c.Ay.set(".si-hero__ganesha", {
                        scale: .5,
                        opacity: 0
                    }), c.Ay.set(".si-hero__gold-line", {
                        scaleX: 0
                    }), c.Ay.set(".si-hero__char", {
                        y: 60,
                        opacity: 0,
                        rotateX: -40
                    });
                    let n = c.Ay.timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    });
                    n.from(".si-hero__temple-backdrop", {
                        opacity: 0,
                        y: 30,
                        duration: 1.2,
                        ease: "power2.out"
                    }), n.to(".si-hero__toran", {
                        y: 0,
                        opacity: 1,
                        duration: .8
                    }, "-=0.8"), n.to(".si-hero__ganesha", {
                        scale: 1,
                        opacity: 1,
                        duration: .6,
                        ease: "back.out(1.8)"
                    }, "-=0.6"), n.from(".si-hero__blessing", {
                        y: 20,
                        opacity: 0,
                        duration: .5
                    }, "-=0.2"), n.from(".si-hero__ornament", {
                        y: 15,
                        opacity: 0,
                        duration: .4
                    }, "-=0.2"), n.from(".si-hero__leaves-divider", {
                        y: 10,
                        opacity: 0,
                        duration: .5
                    }, "-=0.2"), n.from(".si-hero__formal", {
                        y: 15,
                        opacity: 0,
                        duration: .4
                    }, "-=0.15"), n.to(".si-hero__gold-line", {
                        scaleX: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.1"), n.to(".si-hero__char", {
                        y: 0,
                        opacity: 1,
                        rotateX: 0,
                        stagger: .04,
                        duration: .8,
                        ease: "back.out(1.8)"
                    }, "-=0.3"), n.from(".si-hero__ampersand", {
                        scale: 0,
                        opacity: 0,
                        duration: .5,
                        ease: "back.out(2)"
                    }, "-=0.5"), n.from(".si-hero__invite-text", {
                        y: 15,
                        opacity: 0,
                        duration: .4
                    }, "-=0.2"), e.querySelector(".si-hero__date") && n.from(".si-hero__date", {
                        y: 10,
                        opacity: 0,
                        duration: .35
                    }, "-=0.15"), e.querySelector(".si-hero__city") && n.from(".si-hero__city", {
                        y: 10,
                        opacity: 0,
                        duration: .35
                    }, "-=0.15"), d.u.create({
                        trigger: e,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1.2,
                        animation: c.Ay.to(".si-hero__temple-backdrop", {
                            yPercent: 25,
                            ease: "none"
                        })
                    }), d.u.create({
                        trigger: e,
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                        animation: c.Ay.to(".si-hero__content", {
                            yPercent: -8,
                            opacity: .3,
                            ease: "none"
                        })
                    })
                }, {
                    scope: m
                }), (0, r.jsxs)("section", {
                    className: "si-hero".concat(f || j || w ? " si-hero--bright-names" : "").concat(x ? " si-hero--rohith" : "").concat(j ? " si-hero--sa-backdrop" : "").concat(w ? " si-hero--nr-blessing si-hero--nr-scroll" : "").concat(N ? " si-hero--pv" : "").concat("satish-keerthi-wedding-invitation" === u ? " si-hero--sk" : "").concat(C ? " si-hero--vsn" : ""),
                    ref: m,
                    children: [w && (0, r.jsx)("style", {
                        children: '\n          /* Blessing line is a full sentence for this client (not the short\n             "Sri Ganeshaya Namah" default), so the muted opacity 0.8 +\n             italic Cormorant left it visibly weaker than the names below.\n             Lift opacity, deepen color, strengthen the cream halo. */\n          .si-hero--nr-blessing .si-hero__blessing {\n            opacity: 1;\n            color: #3D1C00;\n            font-weight: 600;\n            text-shadow:\n              0 0 8px #FDF5E6,\n              0 0 18px #FDF5E6,\n              0 0 36px #FDF5E6,\n              0 0 56px #FDF5E6;\n          }\n\n          /* Scroll cue — TEXT pill on the right side, parked low in the\n             empty band below the venue line so it never overlaps the names\n             on narrow phones. "SCROLL DOWN ↓" in maroon Jakarta caps on a\n             cream pill with a gold border + double gold ripple ring around\n             it to attract the eye. The ↓ glyph bounces. */\n          .si-hero--nr-scroll .si-hero__scroll-cue {\n            position: absolute;\n            right: max(14px, env(safe-area-inset-right, 14px));\n            bottom: max(56px, calc(env(safe-area-inset-bottom, 0px) + 36px));\n            display: inline-flex;\n            align-items: center;\n            gap: 8px;\n            padding: 10px 16px;\n            border-radius: 999px;\n            background: rgba(253, 245, 230, 0.96);\n            border: 1.5px solid rgba(176, 138, 61, 0.7);\n            box-shadow:\n              0 0 0 4px rgba(253, 245, 230, 0.55),\n              0 10px 26px rgba(94, 15, 15, 0.2),\n              0 3px 8px rgba(94, 15, 15, 0.12);\n            backdrop-filter: blur(6px);\n            -webkit-backdrop-filter: blur(6px);\n            cursor: pointer;\n            z-index: 9;\n            color: #5E0F0F;\n            font-family: var(--font-jakarta), "Plus Jakarta Sans", sans-serif;\n            transition: transform 220ms ease, box-shadow 220ms ease;\n            -webkit-tap-highlight-color: transparent;\n            animation: nr-scroll-breathe 2.6s ease-in-out infinite;\n          }\n          .si-hero--nr-scroll .si-hero__scroll-cue::before,\n          .si-hero--nr-scroll .si-hero__scroll-cue::after {\n            content: "";\n            position: absolute;\n            inset: -3px;\n            border-radius: 999px;\n            border: 1.5px solid rgba(176, 138, 61, 0.6);\n            pointer-events: none;\n            animation: nr-scroll-ripple 2.4s ease-out infinite;\n          }\n          .si-hero--nr-scroll .si-hero__scroll-cue::after {\n            animation-delay: 1.2s;\n          }\n          .si-hero--nr-scroll .si-hero__scroll-cue:hover,\n          .si-hero--nr-scroll .si-hero__scroll-cue:focus-visible {\n            outline: none;\n            transform: translateY(-2px) scale(1.03);\n            box-shadow:\n              0 0 0 5px rgba(253, 245, 230, 0.7),\n              0 14px 30px rgba(94, 15, 15, 0.26),\n              0 4px 10px rgba(94, 15, 15, 0.16);\n          }\n          .si-hero--nr-scroll .si-hero__scroll-cue:active {\n            transform: translateY(0) scale(0.98);\n          }\n          .si-hero--nr-scroll .si-hero__scroll-text {\n            font-size: 11px;\n            font-weight: 700;\n            letter-spacing: 0.16em;\n            text-transform: uppercase;\n            line-height: 1;\n            color: #5E0F0F;\n            white-space: nowrap;\n          }\n          .si-hero--nr-scroll .si-hero__scroll-arrow {\n            display: inline-block;\n            font-size: 15px;\n            line-height: 1;\n            color: #5E0F0F;\n            animation: nr-scroll-bounce 1.4s ease-in-out infinite;\n          }\n          /* Hide legacy pieces if anything still tries to render them. */\n          .si-hero--nr-scroll .si-hero__scroll-label,\n          .si-hero--nr-scroll .si-hero__scroll-line,\n          .si-hero--nr-scroll .si-hero__scroll-chevron {\n            display: none;\n          }\n          @keyframes nr-scroll-bounce {\n            0%, 100% { transform: translateY(-1px); }\n            50%      { transform: translateY(3px); }\n          }\n          @keyframes nr-scroll-breathe {\n            0%, 100% { transform: scale(1); }\n            50%      { transform: scale(1.03); }\n          }\n          @keyframes nr-scroll-ripple {\n            0%   { transform: scale(1);    opacity: 0.7; }\n            80%  { transform: scale(1.18); opacity: 0; }\n            100% { transform: scale(1.18); opacity: 0; }\n          }\n          /* Small phones (<=380px): slightly tighter padding & font. */\n          @media (max-width: 380px) {\n            .si-hero--nr-scroll .si-hero__scroll-cue {\n              right: 10px;\n              bottom: max(48px, calc(env(safe-area-inset-bottom, 0px) + 30px));\n              padding: 9px 13px;\n              gap: 6px;\n            }\n            .si-hero--nr-scroll .si-hero__scroll-text {\n              font-size: 10px;\n              letter-spacing: 0.14em;\n            }\n            .si-hero--nr-scroll .si-hero__scroll-arrow {\n              font-size: 13px;\n            }\n          }\n          @media (min-width: 768px) {\n            .si-hero--nr-scroll .si-hero__scroll-cue {\n              right: max(28px, env(safe-area-inset-right, 28px));\n              bottom: max(80px, calc(env(safe-area-inset-bottom, 0px) + 60px));\n              padding: 12px 20px;\n              gap: 10px;\n            }\n            .si-hero--nr-scroll .si-hero__scroll-text {\n              font-size: 12px;\n              letter-spacing: 0.18em;\n            }\n            .si-hero--nr-scroll .si-hero__scroll-arrow {\n              font-size: 17px;\n            }\n          }\n          @media (prefers-reduced-motion: reduce) {\n            .si-hero--nr-scroll .si-hero__scroll-cue,\n            .si-hero--nr-scroll .si-hero__scroll-cue::before,\n            .si-hero--nr-scroll .si-hero__scroll-cue::after,\n            .si-hero--nr-scroll .si-hero__scroll-arrow {\n              animation: none;\n            }\n          }\n        '
                    }), j && (0, r.jsx)("style", {
                        children: '\n          /* Soft cream radial backdrop behind the entire content to lift\n             text off the busy gopuram. Sits above temple, below content. */\n          .si-hero--sa-backdrop .si-hero__content {\n            position: relative;\n            z-index: 3;\n          }\n          .si-hero--sa-backdrop .si-hero__content::before {\n            content: "";\n            position: absolute;\n            inset: -8% -12%;\n            z-index: -1;\n            background: radial-gradient(\n              ellipse at center,\n              rgba(253, 245, 230, 0.92) 0%,\n              rgba(253, 245, 230, 0.85) 35%,\n              rgba(253, 245, 230, 0.55) 65%,\n              rgba(253, 245, 230, 0) 100%\n            );\n            pointer-events: none;\n            border-radius: 50%;\n          }\n          /* Push the gopuram further back so text reads cleanly. */\n          .si-hero--sa-backdrop .si-hero__gopuram-img {\n            opacity: 0.18 !important;\n          }\n          @media (min-width: 768px) {\n            .si-hero--sa-backdrop .si-hero__gopuram-img {\n              opacity: 0.22 !important;\n            }\n          }\n          /* Reinforce text contrast — deeper colors, tighter halos. */\n          .si-hero--sa-backdrop .si-hero__name,\n          .si-hero--sa-backdrop .si-hero__ampersand {\n            color: #4A0C0C;\n          }\n          .si-hero--sa-backdrop .si-hero__blessing,\n          .si-hero--sa-backdrop .si-hero__formal,\n          .si-hero--sa-backdrop .si-hero__invite-text,\n          .si-hero--sa-backdrop .si-hero__date,\n          .si-hero--sa-backdrop .si-hero__city {\n            color: #2A1300;\n            text-shadow: 0 1px 0 rgba(253, 245, 230, 0.95);\n          }\n          .si-hero--sa-backdrop .si-hero__date,\n          .si-hero--sa-backdrop .si-hero__city {\n            font-weight: 700;\n          }\n        '
                    }), C && (0, r.jsx)("style", {
                        children: "\n          /* Date — larger, deep maroon, no background */\n          .si-hero--vsn .si-hero__date {\n            font-size: 1.35rem;\n            font-weight: 800;\n            letter-spacing: 0.14em;\n            color: #3D0000;\n            text-shadow:\n              0 0 10px rgba(253, 245, 230, 0.9),\n              0 0 22px rgba(253, 245, 230, 0.8),\n              0 0 40px rgba(253, 245, 230, 0.6);\n          }\n          @media (min-width: 768px) {\n            .si-hero--vsn .si-hero__date {\n              font-size: 1.6rem;\n            }\n          }\n          /* Invite text + city — brighter and slightly larger */\n          .si-hero--vsn .si-hero__invite-text,\n          .si-hero--vsn .si-hero__city {\n            font-size: 1.05rem;\n            font-weight: 600;\n            color: #3D0000;\n            text-shadow:\n              0 0 8px rgba(253, 245, 230, 0.95),\n              0 0 18px rgba(253, 245, 230, 0.85),\n              0 0 36px rgba(253, 245, 230, 0.65);\n          }\n          @media (min-width: 768px) {\n            .si-hero--vsn .si-hero__invite-text,\n            .si-hero--vsn .si-hero__city {\n              font-size: 1.2rem;\n            }\n          }\n          /* Formal line — same treatment */\n          .si-hero--vsn .si-hero__formal {\n            font-weight: 600;\n            color: #3D0000;\n            text-shadow:\n              0 0 8px rgba(253, 245, 230, 0.95),\n              0 0 18px rgba(253, 245, 230, 0.85);\n          }\n        "
                    }), (0, r.jsx)("div", {
                        className: "si-hero__toran",
                        "aria-hidden": "true",
                        children: [1, 2, 1, 2, 1, 2, 1, 2].map((e, n) => (0, r.jsx)(p, {
                            src: "/assets/south-indian/toran-type-".concat(e, ".png"),
                            alt: "",
                            width: 517,
                            height: 916,
                            className: "si-hero__toran-element si-hero__toran-element--".concat(n),
                            priority: !0
                        }, n))
                    }), (0, r.jsxs)("div", {
                        className: "si-hero__content",
                        children: [(0, r.jsx)("div", {
                            className: "si-hero__ganesha",
                            children: N ? (0, r.jsx)(p, {
                                src: "/assets/south-indian/radha-krishna-pv2.png",
                                alt: "Sri Radha Krishna",
                                width: 1024,
                                height: 1536,
                                className: "si-hero__ganesha-img si-hero__deity-img--pv"
                            }) : k ? (0, r.jsx)(p, {
                                src: "/assets/south-indian/venkateswara.png",
                                alt: "Lord Venkateswara",
                                width: 2e3,
                                height: 2e3,
                                className: "si-hero__ganesha-img"
                            }) : (0, r.jsx)(p, {
                                src: "/assets/south-indian/ganesha.png",
                                alt: "Lord Ganesha",
                                width: 1600,
                                height: 1575,
                                className: "si-hero__ganesha-img"
                            })
                        }), b ? (0, r.jsxs)("div", {
                            className: "si-hero__blessing sr-blessing",
                            children: [(0, r.jsx)("style", {
                                children: "\n              .sr-blessing {\n                display: flex;\n                flex-direction: column;\n                align-items: center;\n                gap: 0.85rem;\n                max-width: 460px;\n                margin-left: auto;\n                margin-right: auto;\n              }\n              .sr-blessing__invocation {\n                display: block;\n                white-space: nowrap;\n                text-align: center;\n              }\n              .sr-blessing__sep {\n                display: inline-block;\n                margin: 0 0.55em;\n                opacity: 0.55;\n              }\n              .sr-blessing__line {\n                display: block;\n                text-align: center;\n              }\n              @media (min-width: 768px) {\n                .sr-blessing { max-width: 540px; }\n                .sr-blessing__sep { margin: 0 0.85em; }\n              }\n            "
                            }), (0, r.jsxs)("span", {
                                className: "sr-blessing__invocation",
                                children: ["Srirastu", (0, r.jsx)("span", {
                                    className: "sr-blessing__sep",
                                    "aria-hidden": "true",
                                    children: "|"
                                }), "Shubhamastu", (0, r.jsx)("span", {
                                    className: "sr-blessing__sep",
                                    "aria-hidden": "true",
                                    children: "|"
                                }), "Avighnamastu"]
                            }), (0, r.jsx)("span", {
                                className: "sr-blessing__line",
                                children: "Smt. Sangeeta Madhuri and Sri Ramesh Racharla request your gracious presence to bless the wedding of their only daughter"
                            })]
                        }) : (0, r.jsx)("p", {
                            className: "si-hero__blessing",
                            children: y || (k ? "|| Sri Venkateswaraya Namah ||" : "|| Sri Ganeshaya Namah ||")
                        }), (0, r.jsx)("div", {
                            className: "si-hero__ornament",
                            children: (0, r.jsx)(p, {
                                src: "/assets/south-indian/gold-divider.svg",
                                alt: "",
                                width: 120,
                                height: 32,
                                className: "si-hero__ornament-img"
                            })
                        }), !b && (0, r.jsx)("p", {
                            className: "si-hero__formal",
                            children: "Together with the blessings of their families"
                        }), (0, r.jsxs)("div", {
                            className: "si-hero__names",
                            children: [(0, r.jsx)("h1", {
                                className: "si-hero__name",
                                children: (C ? T : S).map((e, n) => (0, r.jsx)("span", {
                                    className: "si-hero__char",
                                    children: e
                                }, "first-".concat(n)))
                            }), (0, r.jsx)("span", {
                                className: "si-hero__ampersand",
                                children: "&"
                            }), (0, r.jsx)("h1", {
                                className: "si-hero__name",
                                children: (C ? S : T).map((e, n) => (0, r.jsx)("span", {
                                    className: "si-hero__char",
                                    children: e
                                }, "second-".concat(n)))
                            })]
                        }), !b && (0, r.jsx)("p", {
                            className: "si-hero__invite-text",
                            children: x ? "Cordially invite you to celebrate their wedding" : "cordially invite you to celebrate their wedding"
                        }), (0, r.jsx)("div", {
                            className: "si-hero__gold-line si-gold-line"
                        }), _ && (0, r.jsx)("p", {
                            className: "si-hero__date",
                            children: (e => {
                                if (!x) return e;
                                let n = e.match(/^(.*?)(\d+)(st|nd|rd|th)(.*)$/i);
                                if (!n) return e;
                                let [, t, a, s, i] = n;
                                return (0, r.jsxs)(r.Fragment, {
                                    children: [t, (0, r.jsx)("span", {
                                        className: "si-hero__date-day",
                                        children: a
                                    }), (0, r.jsx)("sup", {
                                        className: "si-hero__date-ord",
                                        children: s
                                    }), i]
                                })
                            })(_)
                        }), A && (0, r.jsx)("p", {
                            className: "si-hero__city",
                            children: A
                        })]
                    }), (0, r.jsx)("div", {
                        className: "si-hero__leaf si-hero__leaf--left",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(p, {
                            src: "/assets/south-indian/banana-leaf-left.png",
                            alt: "",
                            width: 1536,
                            height: 2752,
                            className: "si-hero__leaf-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "si-hero__leaf si-hero__leaf--right",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(p, {
                            src: "/assets/south-indian/banana-leaf-right.png",
                            alt: "",
                            width: 1536,
                            height: 2752,
                            className: "si-hero__leaf-img"
                        })
                    }), (0, r.jsx)("div", {
                        className: "si-hero__sky-bg",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(p, {
                            src: "/assets/south-indian/hero-sky-bg.png",
                            alt: "",
                            width: 1080,
                            height: 1080,
                            className: "si-hero__sky-img",
                            priority: !0
                        })
                    }), (0, r.jsx)("div", {
                        className: "si-hero__temple-backdrop",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(p, {
                            src: "/assets/south-indian/gopuram-watercolor.png",
                            alt: "",
                            width: 800,
                            height: 700,
                            className: "si-hero__gopuram-img"
                        })
                    }), w && (0, r.jsxs)("button", {
                        type: "button",
                        className: "si-hero__scroll-cue",
                        "aria-label": "Scroll to next section",
                        onClick: () => {
                            var e;
                            let n = null == (e = m.current) ? void 0 : e.nextElementSibling;
                            n ? n.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                            }) : window.scrollBy({
                                top: .9 * window.innerHeight,
                                behavior: "smooth"
                            })
                        },
                        children: [(0, r.jsx)("span", {
                            className: "si-hero__scroll-text",
                            children: "Scroll Down"
                        }), (0, r.jsx)("span", {
                            className: "si-hero__scroll-arrow",
                            "aria-hidden": "true",
                            children: "↓"
                        })]
                    })]
                })
            }

            function m(e) {
                let [n, t] = (0, a.useState)(!1);
                return n ? null : (0, r.jsx)(o.default, { ...e,
                    onError: () => t(!0)
                })
            }

            function h() {
                var e, n;
                let {
                    coupleDetails: t,
                    slug: i
                } = (0, s.d)(), d = (0, a.useRef)(null), p = "sudheer-raveena-wedding-invitation" === i;
                if ((0, l.L)(() => {
                        let e = d.current;
                        if (!e) return;
                        let n = e.querySelectorAll(".si-couple__card"),
                            t = e.querySelector(".si-couple__divider");
                        n[0] && c.Ay.from(n[0], {
                            x: -60,
                            rotation: -3,
                            opacity: 0,
                            duration: .9,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 80%",
                                toggleActions: "play none none none"
                            }
                        }), n[1] && c.Ay.from(n[1], {
                            x: 60,
                            rotation: 3,
                            opacity: 0,
                            duration: .9,
                            delay: .15,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 80%",
                                toggleActions: "play none none none"
                            }
                        }), e.querySelectorAll(".si-couple__photo").forEach(n => {
                            c.Ay.from(n, {
                                scale: 1.2,
                                duration: 1.2,
                                ease: "power2.out",
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top 80%",
                                    toggleActions: "play none none none"
                                }
                            })
                        }), t && c.Ay.from(t, {
                            scale: 0,
                            opacity: 0,
                            duration: .6,
                            delay: .4,
                            ease: "back.out(2)",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 80%",
                                toggleActions: "play none none none"
                            }
                        }), c.Ay.from(e.querySelector(".si-couple__heading"), {
                            y: 30,
                            opacity: 0,
                            duration: .6,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        })
                    }, {
                        scope: d
                    }), !t) return null;
                let {
                    groomFullName: u,
                    groomPhoto: h,
                    groomParentLabel: g,
                    groomParents: _,
                    brideFullName: v,
                    bridePhoto: y,
                    brideParentLabel: f,
                    brideParents: x
                } = t, b = null == h || null == (e = h.node) ? void 0 : e.sourceUrl, j = null == y || null == (n = y.node) ? void 0 : n.sourceUrl;
                return (0, r.jsxs)("section", {
                    className: "si-section si-couple".concat("ca-phanitej-raja-vibha-b-g-wedding-invitation" === i ? " si-couple--pv" : "").concat("satish-keerthi-wedding-invitation" === i ? " si-couple--sk" : ""),
                    ref: d,
                    children: [p ? (0, r.jsx)("style", {
                        children: '\n          .sr-couple-role {\n            font-family: var(--font-jakarta), "Plus Jakarta Sans", sans-serif;\n            font-size: 0.7rem;\n            font-weight: 500;\n            text-transform: uppercase;\n            letter-spacing: 0.18em;\n            color: var(--si-gold-dark, #b08a3d);\n            margin: 0 0 var(--si-space-2) 0;\n            text-align: center;\n          }\n          @media (min-width: 768px) {\n            .sr-couple-role { font-size: 0.78rem; }\n          }\n        '
                    }) : (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)("h2", {
                            className: "si-couple__heading",
                            children: "About the Couple"
                        }), (0, r.jsx)("div", {
                            className: "si-gold-line"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "si-couple__cards",
                        children: "venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === i ? (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsxs)("div", {
                                className: "si-couple__card",
                                children: [b && (0, r.jsxs)("div", {
                                    className: "si-couple__photo-wrapper",
                                    children: [(0, r.jsx)(m, {
                                        src: "/assets/south-indian/marigold-wreath.png",
                                        alt: "",
                                        width: 1240,
                                        height: 1240,
                                        className: "si-couple__wreath",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("div", {
                                        className: "si-couple__photo-frame",
                                        children: (0, r.jsx)(o.default, {
                                            src: b,
                                            alt: u,
                                            width: 160,
                                            height: 160,
                                            className: "si-couple__photo"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "si-couple__name",
                                    children: u
                                }), (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: "Grand S/O"
                                    }), "Late Thotapalli Parthasaradhy Naidu garu & Late Indiradevi garu"]
                                }), _ && (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    style: {
                                        marginTop: "6px"
                                    },
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: g || "Son of"
                                    }), _]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "si-couple__divider",
                                children: (0, r.jsx)("span", {
                                    className: "si-couple__amp",
                                    children: "&"
                                })
                            }), (0, r.jsxs)("div", {
                                className: "si-couple__card",
                                children: [j && (0, r.jsxs)("div", {
                                    className: "si-couple__photo-wrapper",
                                    children: [(0, r.jsx)(m, {
                                        src: "/assets/south-indian/marigold-wreath.png",
                                        alt: "",
                                        width: 1240,
                                        height: 1240,
                                        className: "si-couple__wreath",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("div", {
                                        className: "si-couple__photo-frame",
                                        children: (0, r.jsx)(o.default, {
                                            src: j,
                                            alt: v,
                                            width: 160,
                                            height: 160,
                                            className: "si-couple__photo"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "si-couple__name",
                                    children: v
                                }), (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: "Grand D/O"
                                    }), "Late Laxman Rao Jupally garu and Late Buchamma Jupally garu"]
                                }), x && (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    style: {
                                        marginTop: "6px"
                                    },
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: f || "Daughter of"
                                    }), x]
                                })]
                            })]
                        }) : (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsxs)("div", {
                                className: "si-couple__card",
                                children: [p && (0, r.jsx)("p", {
                                    className: "sr-couple-role",
                                    children: "Bride-to-be"
                                }), b && (0, r.jsxs)("div", {
                                    className: "si-couple__photo-wrapper",
                                    children: [(0, r.jsx)(m, {
                                        src: "/assets/south-indian/marigold-wreath.png",
                                        alt: "",
                                        width: 1240,
                                        height: 1240,
                                        className: "si-couple__wreath",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("div", {
                                        className: "si-couple__photo-frame",
                                        children: (0, r.jsx)(o.default, {
                                            src: b,
                                            alt: u,
                                            width: 160,
                                            height: 160,
                                            className: "si-couple__photo"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "si-couple__name",
                                    children: u
                                }), _ && (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: g || "Son of"
                                    }), _]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "si-couple__divider",
                                children: (0, r.jsx)("span", {
                                    className: "si-couple__amp",
                                    children: "&"
                                })
                            }), (0, r.jsxs)("div", {
                                className: "si-couple__card",
                                children: [p && (0, r.jsx)("p", {
                                    className: "sr-couple-role",
                                    children: "Groom-to-be"
                                }), j && (0, r.jsxs)("div", {
                                    className: "si-couple__photo-wrapper",
                                    children: [(0, r.jsx)(m, {
                                        src: "/assets/south-indian/marigold-wreath.png",
                                        alt: "",
                                        width: 1240,
                                        height: 1240,
                                        className: "si-couple__wreath",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("div", {
                                        className: "si-couple__photo-frame",
                                        children: (0, r.jsx)(o.default, {
                                            src: j,
                                            alt: v,
                                            width: 160,
                                            height: 160,
                                            className: "si-couple__photo"
                                        })
                                    })]
                                }), (0, r.jsx)("h3", {
                                    className: "si-couple__name",
                                    children: v
                                }), x && (0, r.jsxs)("p", {
                                    className: "si-couple__parents",
                                    children: [(0, r.jsx)("span", {
                                        className: "si-couple__parent-label",
                                        children: f || "Daughter of"
                                    }), x]
                                })]
                            })]
                        })
                    })]
                })
            }
            t(73962), c.Ay.registerPlugin(d.u), t(67182), c.Ay.registerPlugin(d.u);
            var g = t(43711);
            t(681), c.Ay.registerPlugin(d.u);
            let _ = {
                wedding: "Muhurtham",
                reception: "Reception",
                engagement: "Engagement",
                haldi: "Haldi",
                mehendi: "Mehendi",
                sangeet: "Sangeeth",
                other: "Ceremony"
            };

            function v(e) {
                let {
                    event: n,
                    hideLocation: t = !1
                } = e, a = _[n.type] || n.name;
                return (0, r.jsxs)("div", {
                    className: "si-event-card",
                    children: [(0, r.jsx)("div", {
                        className: "si-event-card__accent"
                    }), (0, r.jsx)("h3", {
                        className: "si-event-card__name",
                        children: n.name
                    }), "other" !== n.type && n.name !== a && (0, r.jsx)("p", {
                        className: "si-event-card__type",
                        children: a
                    }), n.date && (0, r.jsx)("p", {
                        className: "si-event-card__date",
                        children: n.date
                    }), n.time && (0, r.jsx)("p", {
                        className: "si-event-card__time",
                        children: n.time
                    }), n.extraNote && (0, r.jsx)("p", {
                        className: "si-event-card__time",
                        style: {
                            fontStyle: "italic"
                        },
                        children: n.extraNote
                    }), !t && n.venue && (0, r.jsx)("p", {
                        className: "si-event-card__venue",
                        children: n.venue
                    }), !t && n.mapLink && (0, r.jsx)("a", {
                        href: n.mapLink,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "si-event-card__directions",
                        children: "Get Directions"
                    })]
                })
            }

            function y() {
                var e, n, t;
                let {
                    events: i,
                    slug: o,
                    venue: d
                } = (0, s.d)(), p = (0, g.xm)(i), u = (0, a.useRef)(null), m = "ca-phanitej-raja-vibha-b-g-wedding-invitation" === o, h = null == d || null == (e = d.venueName) ? void 0 : e.trim(), _ = null == d || null == (n = d.venueAddress) ? void 0 : n.trim(), y = null == d || null == (t = d.venueDirectionsUrl) ? void 0 : t.trim(), f = p;
                if ("sudheer-raveena-wedding-invitation" === o) {
                    let e = [...p],
                        n = e.findIndex(e => "wedding" === e.name.trim().toLowerCase());
                    if (n >= 0) {
                        let [t] = e.splice(n, 1), r = Math.min(4, e.length);
                        e.splice(r, 0, { ...t,
                            extraNote: "Followed by Lunch"
                        }), f = e
                    }
                }
                if ("sreeram-bhanu-priya-wedding-invitation" === o) {
                    let e = ["pelli kuthuru", "mehndi", "haldi/mangala snanam", "haldi (pelli kuthuru)", "odugu/upanayana", "wedding", "vratham", "reception"];
                    f = [...f].sort((n, t) => {
                        let r = e.indexOf(n.name.trim().toLowerCase()),
                            a = e.indexOf(t.name.trim().toLowerCase());
                        return (-1 === r ? 999 : r) - (-1 === a ? 999 : a)
                    })
                }
                if (m) {
                    let e = [...p],
                        n = e.findIndex(e => "wedding" === e.type),
                        t = e.findIndex(e => "reception" === e.type);
                    n >= 0 && t >= 0 && n < t && ([e[n], e[t]] = [e[t], e[n]]), f = e
                }
                return ((0, l.L)(() => {
                    let e = u.current;
                    e && (c.Ay.from(e.querySelector(".si-events__heading"), {
                        y: 30,
                        opacity: 0,
                        duration: .6,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: e,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }), e.querySelectorAll(".si-event-card").forEach((e, n) => {
                        c.Ay.from(e, {
                            x: n % 2 == 0 ? -50 : 50,
                            opacity: 0,
                            duration: .7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 88%",
                                toggleActions: "play none none none"
                            }
                        });
                        let t = e.querySelector(".si-event-card__accent");
                        t && c.Ay.from(t, {
                            scaleX: 0,
                            duration: .5,
                            delay: .2,
                            ease: "back.out(1.8)",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 88%",
                                toggleActions: "play none none none"
                            }
                        })
                    }))
                }, {
                    scope: u,
                    dependencies: [f.length]
                }), 0 === f.length) ? null : (0, r.jsxs)("section", {
                    className: "si-section si-events".concat(m ? " si-events--pv" : ""),
                    ref: u,
                    children: [(0, r.jsx)("h2", {
                        className: "si-events__heading",
                        children: "Wedding Events"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), (0, r.jsx)("div", {
                        className: "si-events__grid",
                        children: f.map((e, n) => (0, r.jsx)(v, {
                            event: e,
                            hideLocation: m
                        }, n))
                    }), "venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === o && (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)("style", {
                            children: '\n            .vsn-events-notice {\n              display: flex;\n              align-items: center;\n              justify-content: center;\n              gap: 10px;\n              margin-top: 28px;\n              padding: 14px 24px;\n              background: rgba(253, 245, 230, 0.85);\n              border: 1px solid rgba(176, 138, 61, 0.55);\n              border-radius: 12px;\n              max-width: 480px;\n              margin-left: auto;\n              margin-right: auto;\n            }\n            .vsn-events-notice__icon {\n              font-size: 1.1rem;\n              flex-shrink: 0;\n              color: #B08A3D;\n            }\n            .vsn-events-notice__text {\n              font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n              font-style: italic;\n              font-size: 0.9375rem;\n              color: #5E0F0F;\n              line-height: 1.4;\n              text-align: center;\n              margin: 0;\n            }\n            @media (min-width: 768px) {\n              .vsn-events-notice { padding: 16px 32px; }\n              .vsn-events-notice__text { font-size: 1.0625rem; }\n            }\n          '
                        }), (0, r.jsxs)("div", {
                            className: "vsn-events-notice",
                            role: "note",
                            children: [(0, r.jsx)("span", {
                                className: "vsn-events-notice__icon",
                                "aria-hidden": "true",
                                children: "✦"
                            }), (0, r.jsx)("p", {
                                className: "vsn-events-notice__text",
                                children: "More details about our other events and venues will be shared soon. Please RSVP below for Pelli."
                            }), (0, r.jsx)("span", {
                                className: "vsn-events-notice__icon",
                                "aria-hidden": "true",
                                children: "✦"
                            })]
                        })]
                    }), m && h && (0, r.jsxs)("div", {
                        className: "si-events__shared-venue",
                        children: [(0, r.jsx)("span", {
                            className: "si-events__shared-venue-label",
                            children: "All events at"
                        }), (0, r.jsx)("span", {
                            className: "si-events__shared-venue-name",
                            children: h
                        }), _ && (0, r.jsx)("span", {
                            className: "si-events__shared-venue-address",
                            children: _
                        }), y && (0, r.jsx)("a", {
                            href: y,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "si-events__shared-venue-map",
                            children: "Get Directions"
                        })]
                    })]
                })
            }
            var f = t(36117),
                x = t.n(f);

            function b(e) {
                let n = x()(),
                    t = x()(e).diff(n, "second");
                return t <= 0 ? {
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                } : {
                    days: Math.floor(t / 86400),
                    hours: Math.floor(t % 86400 / 3600),
                    minutes: Math.floor(t % 3600 / 60),
                    seconds: t % 60
                }
            }

            function j(e) {
                let {
                    value: n,
                    label: t,
                    prevValue: s
                } = e, i = (0, a.useRef)(null);
                return (0, a.useEffect)(() => {
                    s !== n && i.current && c.Ay.fromTo(i.current, {
                        y: -8,
                        opacity: .4
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .35,
                        ease: "power2.out"
                    })
                }, [n, s]), (0, r.jsxs)("div", {
                    className: "si-countdown__unit",
                    children: [(0, r.jsx)("div", {
                        className: "si-countdown__number",
                        ref: i,
                        children: String(n).padStart(2, "0")
                    }), (0, r.jsx)("div", {
                        className: "si-countdown__label",
                        children: t
                    })]
                })
            }

            function w() {
                let {
                    weddingDetails: e
                } = (0, s.d)(), n = (0, a.useRef)(null), t = (0, g.Rz)(null == e ? void 0 : e.weddingDate, null == e ? void 0 : e.weddingTime), [i, o] = (0, a.useState)({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                }), [d, p] = (0, a.useState)({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                }), [u, m] = (0, a.useState)(!1);
                return ((0, a.useEffect)(() => {
                    if (!t) return;
                    m(!0), o(b(t));
                    let e = setInterval(() => {
                        o(e => (p(e), b(t)))
                    }, 1e3);
                    return () => clearInterval(e)
                }, [t]), (0, l.L)(() => {
                    let e = n.current;
                    if (!e) return;
                    c.Ay.from(e.querySelector(".si-countdown__heading"), {
                        y: 30,
                        opacity: 0,
                        duration: .6,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: e,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    });
                    let t = e.querySelectorAll(".si-countdown__unit");
                    c.Ay.from(t, {
                        y: 40,
                        opacity: 0,
                        scale: .8,
                        duration: .6,
                        stagger: .1,
                        ease: "back.out(1.7)",
                        scrollTrigger: {
                            trigger: e,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: n
                }), null == e ? void 0 : e.weddingDate) ? (0, r.jsxs)("section", {
                    className: "si-section si-countdown",
                    ref: n,
                    children: [(0, r.jsx)("h2", {
                        className: "si-countdown__heading",
                        children: "Counting Down To"
                    }), (0, r.jsx)("p", {
                        className: "si-countdown__subheading",
                        children: "Our Special Day"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), (0, r.jsxs)("div", {
                        className: "si-countdown__timer",
                        style: {
                            opacity: +!!u
                        },
                        children: [(0, r.jsx)(j, {
                            value: i.days,
                            label: "Days",
                            prevValue: d.days
                        }), (0, r.jsx)("span", {
                            className: "si-countdown__sep",
                            children: ":"
                        }), (0, r.jsx)(j, {
                            value: i.hours,
                            label: "Hours",
                            prevValue: d.hours
                        }), (0, r.jsx)("span", {
                            className: "si-countdown__sep",
                            children: ":"
                        }), (0, r.jsx)(j, {
                            value: i.minutes,
                            label: "Minutes",
                            prevValue: d.minutes
                        }), (0, r.jsx)("span", {
                            className: "si-countdown__sep",
                            children: ":"
                        }), (0, r.jsx)(j, {
                            value: i.seconds,
                            label: "Seconds",
                            prevValue: d.seconds
                        })]
                    })]
                }) : null
            }
            t(69863), c.Ay.registerPlugin(d.u);
            var N = t(79316);

            function k() {
                let {
                    gallery: e,
                    slug: n
                } = (0, s.d)(), t = (0, g.GP)(e), i = "eswar-kumar-likhita-wedding-invitation" === n;
                if (i && t.length >= 2) {
                    let e = t[1];
                    t = [...t.slice(0, 1), ...t.slice(2), e]
                }
                let d = "mahesh-sai-sree-wedding-invitation" === n || "vishnu-praneetha-wedding-invitation" === n ? [3] : i && t.length >= 2 ? [t.length - 1] : [],
                    [p, u] = (0, a.useState)(-1),
                    m = (0, a.useRef)(null),
                    h = (0, a.useCallback)(e => {
                        u(e)
                    }, []);
                if ((0, l.L)(() => {
                        let e = m.current;
                        e && (c.Ay.from(e.querySelector(".si-gallery__heading"), {
                            y: 30,
                            opacity: 0,
                            duration: .6,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        }), e.querySelectorAll(".si-gallery__item").forEach((n, t) => {
                            let r = c.Ay.utils.random(-5, 5);
                            c.Ay.from(n, {
                                scale: .7,
                                rotation: r,
                                opacity: 0,
                                duration: .6,
                                delay: .08 * t,
                                ease: "back.out(1.4)",
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top 75%",
                                    toggleActions: "play none none none"
                                }
                            }), c.Ay.to(n, {
                                yPercent: -8,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: n,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: 1
                                }
                            })
                        }))
                    }, {
                        scope: m,
                        dependencies: [t.length]
                    }), 0 === t.length) return null;
                let _ = t.map(e => ({
                        src: e
                    })),
                    v = "suchith-and-aishwarya-wedding-invitation" === n,
                    y = "santhosh-indraja-wedding-invitation" === n,
                    f = "ca-phanitej-raja-vibha-b-g-wedding-invitation" === n,
                    x = [v ? "si-gallery--sa-portrait" : "", y ? "si-gallery--si-fullwidth" : "", f ? "si-gallery--pv" : ""].filter(Boolean).join(" ");
                return (0, r.jsxs)("section", {
                    className: "si-section si-gallery".concat(x ? " ".concat(x) : ""),
                    ref: m,
                    children: [y && (0, r.jsx)("style", {
                        children: '\n          /* Mobile only: stack the two photos vertically at full width\n             and preserve each photo\'s natural aspect ratio so nothing\n             is cropped. Desktop layout is unchanged. */\n          @media (max-width: 639px) {\n            .si-gallery--si-fullwidth .si-gallery__grid[data-count="2"] {\n              grid-template-columns: 1fr;\n              gap: 12px;\n            }\n            .si-gallery--si-fullwidth .si-gallery__grid[data-count="2"] .si-gallery__item {\n              aspect-ratio: auto;\n            }\n            .si-gallery--si-fullwidth .si-gallery__grid[data-count="2"] .si-gallery__photo {\n              height: auto;\n              width: 100%;\n              object-fit: contain;\n              display: block;\n            }\n          }\n        '
                    }), f && (0, r.jsx)("style", {
                        children: "\n          /* Mobile only: keep a clean 2-up grid (photos one after another)\n             but size every cell to the photos' real 2:3 portrait ratio so\n             cover never crops — no featured 16:10 banner, no 1:1 squares.\n             Desktop keeps the default multi-photo grid. */\n          @media (max-width: 639px) {\n            .si-gallery--pv .si-gallery__grid {\n              grid-template-columns: 1fr 1fr !important;\n              gap: 8px;\n            }\n            .si-gallery--pv .si-gallery__grid .si-gallery__item {\n              grid-column: auto !important;\n              aspect-ratio: 2 / 3 !important;\n            }\n            .si-gallery--pv .si-gallery__grid .si-gallery__photo {\n              object-fit: cover;\n              object-position: center;\n            }\n          }\n        "
                    }), v && (0, r.jsx)("style", {
                        children: '\n          /* Override the featured (first) photo aspect ratio so the full\n             portrait of bride + groom fits without head crop. */\n          .si-gallery--sa-portrait .si-gallery__grid[data-count="1"] .si-gallery__item:first-child,\n          .si-gallery--sa-portrait .si-gallery__grid[data-count="3"] .si-gallery__item:first-child,\n          .si-gallery--sa-portrait .si-gallery__grid[data-count="5"] .si-gallery__item:first-child,\n          .si-gallery--sa-portrait .si-gallery__grid[data-count="6"] .si-gallery__item:first-child,\n          .si-gallery--sa-portrait .si-gallery__grid[data-count="many"] .si-gallery__item:first-child {\n            aspect-ratio: 4 / 5 !important;\n          }\n          @media (min-width: 640px) {\n            .si-gallery--sa-portrait .si-gallery__grid[data-count="3"] .si-gallery__item:first-child,\n            .si-gallery--sa-portrait .si-gallery__grid[data-count="5"] .si-gallery__item:first-child,\n            .si-gallery--sa-portrait .si-gallery__grid[data-count="6"] .si-gallery__item:first-child,\n            .si-gallery--sa-portrait .si-gallery__grid[data-count="many"] .si-gallery__item:first-child {\n              aspect-ratio: 16 / 11 !important;\n            }\n          }\n          /* Anchor the crop to the top on every photo so heads stay\n             visible — every photo in this client\'s gallery is portrait. */\n          .si-gallery--sa-portrait .si-gallery__grid .si-gallery__photo {\n            object-position: center top;\n          }\n        '
                    }), (0, r.jsx)("h2", {
                        className: "si-gallery__heading",
                        children: "Captured Moments"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), (0, r.jsx)("div", {
                        className: "si-gallery__grid",
                        "data-count": t.length <= 6 ? t.length : "many",
                        children: t.map((e, n) => (0, r.jsx)("button", {
                            className: "si-gallery__item".concat(d.includes(n) ? " si-gallery__item--full-width" : ""),
                            onClick: () => h(n),
                            type: "button",
                            "aria-label": "View photo ".concat(n + 1),
                            children: (0, r.jsx)(o.default, {
                                src: e,
                                alt: "Wedding photo ".concat(n + 1),
                                width: 400,
                                height: 400,
                                className: "si-gallery__photo"
                            })
                        }, n))
                    }), (0, r.jsx)(N.Ay, {
                        open: p >= 0,
                        index: p,
                        close: () => u(-1),
                        slides: _,
                        styles: {
                            container: {
                                backgroundColor: "rgba(10, 10, 11, 0.95)"
                            }
                        }
                    })]
                })
            }

            function C() {
                let {
                    videoSection: e,
                    sectionVisibility: n
                } = (0, s.d)();
                if ((null == n ? void 0 : n.showVideo) === !1 || !(null == e ? void 0 : e.videoUrl)) return null;
                let {
                    videoUrl: t,
                    videoTitle: a,
                    videoOrientation: i
                } = e, o = a || "A Special Glimpse", l = function(e) {
                    for (let n of [/(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/]) {
                        let t = e.match(n);
                        if (t) return t[1]
                    }
                    return null
                }(t), c = l ? null : function(e) {
                    let n = e.match(/vimeo\.com\/(\d+)/);
                    return n ? n[1] : null
                }(t);
                return (0, r.jsxs)("section", {
                    className: "si-section si-video".concat("portrait" === i ? " si-video--portrait" : ""),
                    children: [(0, r.jsx)("h2", {
                        className: "si-video__heading",
                        children: o
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), (0, r.jsxs)("div", {
                        className: "si-video__wrapper",
                        children: [l && (0, r.jsx)("iframe", {
                            className: "si-video__iframe",
                            src: "https://www.youtube.com/embed/".concat(l, "?rel=0&modestbranding=1&vq=hd1080&hd=1"),
                            title: o,
                            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                            allowFullScreen: !0,
                            loading: "lazy"
                        }), c && (0, r.jsx)("iframe", {
                            className: "si-video__iframe",
                            src: "https://player.vimeo.com/video/".concat(c, "?byline=0&portrait=0"),
                            title: o,
                            allow: "autoplay; fullscreen; picture-in-picture",
                            allowFullScreen: !0,
                            loading: "lazy"
                        }), !l && !c && (0, r.jsx)("video", {
                            className: "si-video__native",
                            controls: !0,
                            preload: "metadata",
                            playsInline: !0,
                            children: (0, r.jsx)("source", {
                                src: t
                            })
                        })]
                    })]
                })
            }

            function A(e) {
                let n = e.trim();
                if (n.includes("/maps/embed") || n.startsWith("<")) return n;
                let t = n.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
                if (t) return "https://www.google.com/maps?q=".concat(t[1], ",").concat(t[2], "&output=embed");
                let r = n.match(/\/place\/([^/@]+)/);
                return r ? "https://www.google.com/maps?q=".concat(encodeURIComponent(r[1]), "&output=embed") : "https://www.google.com/maps?q=".concat(encodeURIComponent(n), "&output=embed")
            }

            function S() {
                let {
                    venue: e,
                    events: n,
                    slug: t
                } = (0, s.d)(), i = (0, a.useRef)(null), d = "suchith-and-aishwarya-wedding-invitation" === t, p = "ca-phanitej-raja-vibha-b-g-wedding-invitation" === t;
                if ("venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === t) return null;
                let u = d ? (0, g.xm)(n).find(e => "reception" === e.type) : null,
                    m = u ? A(u.mapLink || u.venue) : null,
                    h = m && (m.includes("maps.app.goo.gl") || m.includes("goo.gl")) ? "https://www.google.com/maps?q=".concat(encodeURIComponent((null == u ? void 0 : u.venue) || ""), "&output=embed") : m;
                if ((0, l.L)(() => {
                        let e = i.current;
                        if (!e) return;
                        c.Ay.from(e.querySelector(".si-venue__heading"), {
                            y: 30,
                            opacity: 0,
                            duration: .6,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        });
                        let n = e.querySelector(".si-venue__details");
                        n && c.Ay.from(n, {
                            y: 40,
                            scale: .96,
                            opacity: 0,
                            duration: .7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 80%",
                                toggleActions: "play none none none"
                            }
                        });
                        let t = e.querySelector(".si-venue__map");
                        t && c.Ay.from(t, {
                            clipPath: "inset(100% 0% 0% 0%)",
                            duration: .9,
                            delay: .2,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 75%",
                                toggleActions: "play none none none"
                            }
                        })
                    }, {
                        scope: i
                    }), !e) return null;
                let {
                    venueName: _,
                    venueAddress: v,
                    venueMapEmbed: y,
                    venueDirectionsUrl: f
                } = e;
                if (!_ && !v) return null;
                let x = _ ? _ + (v ? ", " + v : "") : v || "",
                    b = null;
                if (y) {
                    let e = A(y);
                    b = (e.includes("maps.app.goo.gl") || e.includes("goo.gl") || /[?&]q=https?(%3A|:)/i.test(e)) && x ? "https://www.google.com/maps?q=".concat(encodeURIComponent(x), "&output=embed") : e
                } else x && (b = "https://www.google.com/maps?q=".concat(encodeURIComponent(x), "&output=embed"));
                return (0, r.jsxs)("section", {
                    className: "si-section si-venue".concat(p ? " si-venue--pv" : ""),
                    ref: i,
                    children: [(0, r.jsx)("h2", {
                        className: "si-venue__heading",
                        children: p ? "Where" : "When & Where"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), !d && (0, r.jsxs)("div", {
                        className: "si-venue__content",
                        children: [(0, r.jsxs)("div", {
                            className: "si-venue__details",
                            children: [_ && (0, r.jsx)("h3", {
                                className: "si-venue__name",
                                children: _
                            }), v && (0, r.jsx)("p", {
                                className: "si-venue__address",
                                children: v
                            }), f && (0, r.jsx)("a", {
                                href: f,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "si-venue__directions-btn",
                                children: "Get Directions"
                            })]
                        }), p && (0, r.jsx)("div", {
                            className: "si-venue__map si-venue__photo",
                            children: (0, r.jsx)(o.default, {
                                src: "/assets/south-indian/clients/phanitej-vibha-venue.jpg",
                                alt: _ || "Wedding venue",
                                width: 680,
                                height: 382,
                                className: "si-venue__photo-img",
                                sizes: "(min-width: 768px) 680px, 100vw"
                            })
                        }), !p && b && !b.startsWith("<") && (0, r.jsx)("div", {
                            className: "si-venue__map",
                            children: (0, r.jsx)("iframe", {
                                src: b,
                                className: "si-venue__map-iframe",
                                width: "100%",
                                height: "300",
                                style: {
                                    border: 0
                                },
                                allowFullScreen: !0,
                                loading: "lazy",
                                referrerPolicy: "no-referrer-when-downgrade",
                                title: "Venue location"
                            })
                        }), !p && b && b.startsWith("<") && (() => {
                            let e = b.match(/src=["']([^"']+)["']/),
                                n = e ? e[1] : null;
                            return n ? (0, r.jsx)("div", {
                                className: "si-venue__map",
                                children: (0, r.jsx)("iframe", {
                                    src: n,
                                    className: "si-venue__map-iframe",
                                    width: "100%",
                                    height: "300",
                                    style: {
                                        border: 0
                                    },
                                    allowFullScreen: !0,
                                    loading: "lazy",
                                    referrerPolicy: "no-referrer-when-downgrade",
                                    title: "Venue location"
                                })
                            }) : null
                        })()]
                    }), d && u && (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)("style", {
                            children: '\n            .sa-reception {\n              width: 100%;\n              max-width: var(--si-max-content);\n              margin: var(--si-space-6) auto 0;\n            }\n            .sa-reception__title {\n              font-family: var(--font-great-vibes), "Great Vibes", cursive;\n              font-size: var(--si-text-xl);\n              color: var(--si-maroon);\n              text-align: center;\n              margin: 0 0 var(--si-space-1) 0;\n              font-weight: 400;\n            }\n            @media (min-width: 768px) {\n              .sa-reception__title { font-size: var(--si-text-2xl); }\n            }\n            .sa-reception__rule {\n              width: 56px;\n              height: 1px;\n              margin: 0 auto var(--si-space-5);\n              background: linear-gradient(90deg, transparent, var(--si-gold, #D4A843) 50%, transparent);\n            }\n            .sa-reception__content {\n              display: flex;\n              flex-direction: column;\n              align-items: center;\n              gap: var(--si-space-4);\n              width: 100%;\n            }\n            @media (min-width: 768px) {\n              .sa-reception__content {\n                flex-direction: row;\n                align-items: flex-start;\n                gap: var(--si-space-6);\n              }\n            }\n            .sa-reception__details { text-align: center; flex: 1; }\n            @media (min-width: 768px) {\n              .sa-reception__details { text-align: left; }\n            }\n            .sa-reception__name {\n              font-family: var(--font-playfair), "Playfair Display", serif;\n              font-size: var(--si-text-lg);\n              color: var(--si-maroon);\n              font-weight: 700;\n              margin: 0 0 var(--si-space-2) 0;\n              line-height: 1.25;\n            }\n            .sa-reception__when-label {\n              display: inline-block;\n              font-family: var(--font-jakarta), "Plus Jakarta Sans", sans-serif;\n              font-size: 0.6875rem;\n              font-weight: 600;\n              text-transform: uppercase;\n              letter-spacing: 0.18em;\n              color: var(--si-gold-dark, #B08A3D);\n              margin: var(--si-space-3) 0 6px 0;\n            }\n            @media (min-width: 768px) {\n              .sa-reception__when-label { font-size: 0.75rem; }\n            }\n            .sa-reception__when {\n              font-family: var(--font-cormorant), "Cormorant Garamond", serif;\n              font-size: var(--si-text-base);\n              color: var(--si-brown);\n              line-height: 1.6;\n              margin: 0 0 4px 0;\n            }\n            .sa-reception__when-time {\n              font-family: var(--font-cormorant), "Cormorant Garamond", serif;\n              font-size: var(--si-text-base);\n              color: var(--si-brown-light);\n              font-style: italic;\n              margin: 0 0 var(--si-space-3) 0;\n            }\n            .sa-reception__directions {\n              display: inline-block;\n              font-family: var(--font-jakarta), "Plus Jakarta Sans", sans-serif;\n              font-size: var(--si-text-xs);\n              text-transform: uppercase;\n              letter-spacing: 0.12em;\n              color: var(--si-bg-cream);\n              background: var(--si-maroon);\n              padding: 10px 24px;\n              border-radius: var(--si-radius-sm);\n              text-decoration: none;\n              transition: background 0.2s ease;\n            }\n            .sa-reception__directions:hover { background: var(--si-maroon-light); }\n            .sa-reception__map {\n              flex: 1;\n              width: 100%;\n              max-width: 400px;\n            }\n            .sa-reception__map iframe {\n              width: 100%;\n              height: 250px;\n              border: 0;\n              display: block;\n              border-radius: var(--si-radius-md);\n              border: 1px solid rgba(212, 168, 67, 0.2);\n            }\n            @media (min-width: 768px) {\n              .sa-reception__map iframe { height: 300px; }\n            }\n          '
                        }), (0, r.jsxs)("div", {
                            className: "sa-reception",
                            children: [(0, r.jsx)("h3", {
                                className: "sa-reception__title",
                                children: "Reception"
                            }), (0, r.jsx)("div", {
                                className: "sa-reception__rule",
                                "aria-hidden": "true"
                            }), (0, r.jsxs)("div", {
                                className: "sa-reception__content",
                                children: [(0, r.jsxs)("div", {
                                    className: "sa-reception__details",
                                    children: [(0, r.jsx)("h4", {
                                        className: "sa-reception__name",
                                        children: u.venue
                                    }), (0, r.jsx)("p", {
                                        className: "sa-reception__when-label",
                                        children: "When"
                                    }), u.date && (0, r.jsx)("p", {
                                        className: "sa-reception__when",
                                        children: u.date
                                    }), u.time && (0, r.jsx)("p", {
                                        className: "sa-reception__when-time",
                                        children: u.time
                                    }), u.mapLink && (0, r.jsx)("a", {
                                        href: u.mapLink,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "sa-reception__directions",
                                        children: "Get Directions"
                                    })]
                                }), h && (0, r.jsx)("div", {
                                    className: "sa-reception__map",
                                    children: (0, r.jsx)("iframe", {
                                        src: h,
                                        width: "100%",
                                        height: "300",
                                        allowFullScreen: !0,
                                        loading: "lazy",
                                        referrerPolicy: "no-referrer-when-downgrade",
                                        title: "Reception location"
                                    })
                                })]
                            })]
                        })]
                    })]
                })
            }
            t(89159), t(12452), c.Ay.registerPlugin(d.u), t(37103), t(33631), c.Ay.registerPlugin(d.u);
            var T = t(61817);

            function L() {
                let {
                    rsvpSettings: e,
                    slug: n,
                    events: i
                } = (0, s.d)(), [o, d] = (0, a.useState)(""), [p, u] = (0, a.useState)("1"), [m, h] = (0, a.useState)("0"), [g, _] = (0, a.useState)(""), [v, y] = (0, a.useState)([]), [f, x] = (0, a.useState)(""), [b, j] = (0, a.useState)(!1), [w, N] = (0, a.useState)(!1), [k, C] = (0, a.useState)(""), A = (0, a.useRef)(null), S = i ? Array.from({
                    length: 8
                }, (e, n) => n + 1).filter(e => i["event".concat(e, "Enabled")]).map(e => ({
                    id: "event".concat(e),
                    name: i["event".concat(e, "Name")] || "",
                    date: i["event".concat(e, "Date")] || ""
                })).filter(e => e.name.trim()) : [], L = "yes" === g && S.length > 1;
                if ((0, l.L)(() => {
                        let e = A.current;
                        if (!e) return;
                        c.Ay.from(e.querySelector(".si-rsvp__heading"), {
                            y: 30,
                            opacity: 0,
                            duration: .6,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 85%",
                                toggleActions: "play none none none"
                            }
                        });
                        let n = e.querySelector(".si-rsvp__form");
                        n && c.Ay.from(n, {
                            y: 50,
                            opacity: 0,
                            duration: .8,
                            delay: .15,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 80%",
                                toggleActions: "play none none none"
                            }
                        })
                    }, {
                        scope: A
                    }), !(null == e ? void 0 : e.rsvpEmail)) return null;
                async function z(r) {
                    if (r.preventDefault(), !o || !g) return;
                    N(!0), C("");
                    let a = await (0, T.A)({
                        rsvpEmail: e.rsvpEmail,
                        rsvpSubject: e.rsvpSubject || "Wedding RSVP",
                        invitationSlug: n,
                        formData: {
                            name: o,
                            attending: "yes" === g,
                            adults: p,
                            kids: m,
                            events: L ? v.map(e => {
                                var n, t;
                                return null != (t = null == (n = S.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                            }) : void 0,
                            message: f || void 0
                        }
                    });
                    if (N(!1), !a.success) return void C(a.error || "Something went wrong. Please try again.");
                    j(!0), Promise.resolve().then(t.bind(t, 71708)).then(e => {
                        let n = e.default,
                            t = ["#8B1A1A", "#D4A843", "#2D5A27", "#E8862A", "#FDF5E6"];
                        n({
                            particleCount: 80,
                            spread: 90,
                            origin: {
                                x: .5,
                                y: .7
                            },
                            colors: t,
                            startVelocity: 30
                        }), setTimeout(() => n({
                            particleCount: 50,
                            spread: 70,
                            origin: {
                                x: .2,
                                y: .75
                            },
                            colors: t,
                            startVelocity: 25
                        }), 150), setTimeout(() => n({
                            particleCount: 50,
                            spread: 70,
                            origin: {
                                x: .8,
                                y: .75
                            },
                            colors: t,
                            startVelocity: 25
                        }), 280)
                    })
                }
                return (0, r.jsxs)("section", {
                    className: "si-section si-rsvp",
                    ref: A,
                    children: [(0, r.jsx)("h2", {
                        className: "si-rsvp__heading",
                        children: "Will You Join Us?"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), b ? (0, r.jsxs)("div", {
                        className: "si-rsvp__success",
                        children: [(0, r.jsx)("p", {
                            className: "si-rsvp__success-text",
                            children: "Thank you for your response!"
                        }), (0, r.jsx)("p", {
                            className: "si-rsvp__success-sub",
                            children: "We look forward to celebrating with you."
                        })]
                    }) : (0, r.jsxs)("form", {
                        className: "si-rsvp__form",
                        onSubmit: z,
                        children: [(0, r.jsxs)("div", {
                            className: "si-rsvp__field",
                            children: [(0, r.jsx)("label", {
                                htmlFor: "rsvp-name",
                                className: "si-rsvp__label",
                                children: "Your Name"
                            }), (0, r.jsx)("input", {
                                id: "rsvp-name",
                                type: "text",
                                className: "si-rsvp__input",
                                value: o,
                                onChange: e => d(e.target.value),
                                required: !0,
                                placeholder: "Enter your full name"
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "si-rsvp__field",
                            children: [(0, r.jsx)("label", {
                                className: "si-rsvp__label",
                                children: "Will You Attend?"
                            }), (0, r.jsxs)("div", {
                                className: "si-rsvp__radio-group",
                                children: [(0, r.jsxs)("label", {
                                    className: "si-rsvp__radio",
                                    children: [(0, r.jsx)("input", {
                                        type: "radio",
                                        name: "attending",
                                        value: "yes",
                                        checked: "yes" === g,
                                        onChange: () => _("yes")
                                    }), (0, r.jsx)("span", {
                                        className: "si-rsvp__radio-label",
                                        children: "Joyfully Accept"
                                    })]
                                }), (0, r.jsxs)("label", {
                                    className: "si-rsvp__radio",
                                    children: [(0, r.jsx)("input", {
                                        type: "radio",
                                        name: "attending",
                                        value: "no",
                                        checked: "no" === g,
                                        onChange: () => _("no")
                                    }), (0, r.jsx)("span", {
                                        className: "si-rsvp__radio-label",
                                        children: "Respectfully Decline"
                                    })]
                                })]
                            })]
                        }), "yes" === g && (0, r.jsxs)(r.Fragment, {
                            children: [L && (0, r.jsxs)("div", {
                                className: "si-rsvp__field",
                                children: [(0, r.jsx)("label", {
                                    className: "si-rsvp__label",
                                    children: "Events You'll Attend"
                                }), (0, r.jsx)("div", {
                                    className: "si-rsvp__events",
                                    children: S.map(e => {
                                        let n = v.includes(e.id);
                                        return (0, r.jsxs)("label", {
                                            className: "si-rsvp__event-item".concat(n ? " is-selected" : ""),
                                            children: [(0, r.jsx)("input", {
                                                type: "checkbox",
                                                checked: n,
                                                onChange: () => {
                                                    var n;
                                                    return n = e.id, void y(e => e.includes(n) ? e.filter(e => e !== n) : [...e, n])
                                                },
                                                className: "si-rsvp__event-check"
                                            }), (0, r.jsx)("span", {
                                                className: "si-rsvp__event-tick",
                                                "aria-hidden": "true",
                                                children: n && (0, r.jsx)("svg", {
                                                    width: "10",
                                                    height: "8",
                                                    viewBox: "0 0 10 8",
                                                    fill: "none",
                                                    children: (0, r.jsx)("path", {
                                                        d: "M1 4L3.8 7L9 1",
                                                        stroke: "white",
                                                        strokeWidth: "1.8",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round"
                                                    })
                                                })
                                            }), (0, r.jsx)("span", {
                                                className: "si-rsvp__event-name",
                                                children: e.name
                                            }), e.date && (0, r.jsx)("span", {
                                                className: "si-rsvp__event-date",
                                                children: e.date
                                            })]
                                        }, e.id)
                                    })
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "si-rsvp__guest-row",
                                children: [(0, r.jsxs)("div", {
                                    className: "si-rsvp__field",
                                    children: [(0, r.jsx)("label", {
                                        htmlFor: "rsvp-adults",
                                        className: "si-rsvp__label",
                                        children: "Adults"
                                    }), (0, r.jsx)("select", {
                                        id: "rsvp-adults",
                                        className: "si-rsvp__input si-rsvp__select",
                                        value: p,
                                        onChange: e => u(e.target.value),
                                        children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                            value: e,
                                            children: e
                                        }, e))
                                    })]
                                }), (0, r.jsxs)("div", {
                                    className: "si-rsvp__field",
                                    children: [(0, r.jsx)("label", {
                                        htmlFor: "rsvp-kids",
                                        className: "si-rsvp__label",
                                        children: "Children"
                                    }), (0, r.jsx)("select", {
                                        id: "rsvp-kids",
                                        className: "si-rsvp__input si-rsvp__select",
                                        value: m,
                                        onChange: e => h(e.target.value),
                                        children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                            value: e,
                                            children: e
                                        }, e))
                                    })]
                                })]
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "si-rsvp__field",
                            children: [(0, r.jsx)("label", {
                                htmlFor: "rsvp-message",
                                className: "si-rsvp__label",
                                children: "Message (optional)"
                            }), (0, r.jsx)("textarea", {
                                id: "rsvp-message",
                                className: "si-rsvp__input si-rsvp__textarea",
                                value: f,
                                onChange: e => x(e.target.value),
                                placeholder: "Send your wishes...",
                                rows: 3
                            })]
                        }), k && (0, r.jsx)("p", {
                            style: {
                                color: "#c53030",
                                fontSize: "0.9rem",
                                textAlign: "center"
                            },
                            children: k
                        }), (0, r.jsx)("button", {
                            type: "submit",
                            className: "si-rsvp__submit",
                            disabled: !o || !g || w,
                            children: w ? "Sending..." : "Confirm Attendance"
                        })]
                    })]
                })
            }
            t(42905), c.Ay.registerPlugin(d.u);
            var z = t(98267);

            function M() {
                let {
                    livestream: e,
                    sectionVisibility: n,
                    slug: t
                } = (0, s.d)();
                if ((null == n ? void 0 : n.showLivestream) === !1 || !(null == e ? void 0 : e.livestreamEnabled) || !(null == e ? void 0 : e.livestreamUrl)) return null;
                let a = (0, z.e)(e.livestreamUrl, t);
                return (0, r.jsxs)("section", {
                    className: "si-section si-livestream",
                    children: [(0, r.jsx)("h2", {
                        className: "si-livestream__heading",
                        children: "Watch Live"
                    }), (0, r.jsx)("div", {
                        className: "si-gold-line"
                    }), (0, r.jsx)("p", {
                        className: "si-livestream__subtitle",
                        children: "Can't make it in person? Join us virtually as we celebrate this beautiful moment together."
                    }), (0, r.jsxs)("a", {
                        href: a,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "si-livestream__btn",
                        children: [(0, r.jsxs)("svg", {
                            className: "si-livestream__icon",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            children: [(0, r.jsx)("circle", {
                                cx: "12",
                                cy: "12",
                                r: "10"
                            }), (0, r.jsx)("polygon", {
                                points: "10 8 16 12 10 16 10 8",
                                fill: "currentColor",
                                stroke: "none"
                            })]
                        }), "Join Live Stream"]
                    }), (0, r.jsx)("p", {
                        className: "si-livestream__note",
                        children: "The live stream will begin 30 minutes before the ceremony"
                    })]
                })
            }

            function D(e) {
                let [n, t] = (0, a.useState)(!1);
                return n ? null : (0, r.jsx)(o.default, { ...e,
                    onError: () => t(!0)
                })
            }

            function E() {
                let {
                    coupleDetails: e,
                    slug: n
                } = (0, s.d)(), t = (0, a.useRef)(null), i = (null == e ? void 0 : e.groomFirstName) || "Groom", o = (null == e ? void 0 : e.brideFirstName) || "Bride";
                return (0, l.L)(() => {
                    let e = t.current;
                    if (!e) return;
                    let n = e.querySelectorAll(".si-footer__label, .si-footer__couple, .si-footer__text .si-gold-line, .si-footer__credit");
                    c.Ay.from(n, {
                        y: 25,
                        opacity: 0,
                        duration: .6,
                        stagger: .12,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: e,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }), c.Ay.from(e.querySelector(".si-footer__gopuram-img"), {
                        y: 60,
                        opacity: 0,
                        duration: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: e,
                            start: "top 80%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: t
                }), (0, r.jsxs)("footer", {
                    className: "si-footer",
                    ref: t,
                    children: [(0, r.jsxs)("div", {
                        className: "si-footer__scene",
                        children: [(0, r.jsxs)("div", {
                            className: "si-footer__text",
                            children: [(0, r.jsx)("p", {
                                className: "si-footer__label",
                                children: "The Wedding of"
                            }), (0, r.jsxs)("p", {
                                className: "si-footer__couple",
                                children: [i, " & ", o]
                            }), (0, r.jsx)("div", {
                                className: "si-gold-line"
                            }), "vamshi-mounika-wedding-invitation" === n && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("style", {
                                    children: '\n                .vm-footer-tag {\n                  display: flex;\n                  flex-direction: column;\n                  align-items: center;\n                  margin: var(--si-space-3) 0 var(--si-space-1);\n                  gap: 6px;\n                }\n                .vm-footer-tag__lead {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 0.875rem;\n                  color: var(--si-brown-light);\n                  letter-spacing: 0.02em;\n                  margin: 0;\n                }\n                .vm-footer-tag__row {\n                  display: inline-flex;\n                  align-items: center;\n                  gap: 12px;\n                }\n                .vm-footer-tag__row::before,\n                .vm-footer-tag__row::after {\n                  content: "";\n                  width: 28px;\n                  height: 1px;\n                  background: linear-gradient(90deg, transparent, var(--si-gold) 50%, transparent);\n                }\n                .vm-footer-tag__text {\n                  font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n                  font-weight: 700;\n                  font-size: 1.05rem;\n                  letter-spacing: -0.005em;\n                  color: var(--si-maroon);\n                  line-height: 1.1;\n                }\n                .vm-footer-tag__hash {\n                  font-family: var(--font-great-vibes), "Great Vibes", cursive;\n                  font-weight: 400;\n                  font-size: 1.55rem;\n                  line-height: 1;\n                  color: var(--si-gold-dark);\n                  vertical-align: -3px;\n                  margin-right: 2px;\n                }\n                @media (min-width: 768px) {\n                  .vm-footer-tag__lead { font-size: 0.9375rem; }\n                  .vm-footer-tag__text { font-size: 1.25rem; }\n                  .vm-footer-tag__hash { font-size: 1.85rem; vertical-align: -4px; }\n                  .vm-footer-tag__row::before,\n                  .vm-footer-tag__row::after { width: 40px; }\n                }\n              '
                                }), (0, r.jsxs)("div", {
                                    className: "vm-footer-tag",
                                    "aria-label": "Wedding hashtag",
                                    children: [(0, r.jsx)("p", {
                                        className: "vm-footer-tag__lead",
                                        children: "share their joy with"
                                    }), (0, r.jsx)("span", {
                                        className: "vm-footer-tag__row",
                                        children: (0, r.jsxs)("span", {
                                            className: "vm-footer-tag__text",
                                            children: [(0, r.jsx)("span", {
                                                className: "vm-footer-tag__hash",
                                                "aria-hidden": "true",
                                                children: "#"
                                            }), "VamnikaVaibhogam"]
                                        })
                                    })]
                                })]
                            }), "venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === n && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("style", {
                                    children: '\n                .vsn-footer-wishes {\n                  margin: var(--si-space-3) 0 var(--si-space-2);\n                  text-align: center;\n                }\n                .vsn-footer-wishes__lead {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 0.875rem;\n                  color: var(--si-brown-light);\n                  letter-spacing: 0.04em;\n                  margin: 0 0 6px;\n                }\n                .vsn-footer-wishes__names {\n                  font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n                  font-weight: 600;\n                  font-size: 1rem;\n                  color: var(--si-maroon);\n                  letter-spacing: 0.01em;\n                  line-height: 1.5;\n                  margin: 0;\n                }\n                @media (min-width: 768px) {\n                  .vsn-footer-wishes__lead { font-size: 0.9375rem; }\n                  .vsn-footer-wishes__names { font-size: 1.125rem; }\n                }\n              '
                                }), (0, r.jsxs)("div", {
                                    className: "vsn-footer-wishes",
                                    children: [(0, r.jsx)("p", {
                                        className: "vsn-footer-wishes__lead",
                                        children: "With warm wishes from"
                                    }), (0, r.jsx)("p", {
                                        className: "vsn-footer-wishes__names",
                                        children: "Ajay & Meghana; Nikhil; Meenakshi"
                                    })]
                                })]
                            }), (0, r.jsxs)("p", {
                                className: "si-footer__credit",
                                children: ["Made with love by", " ", (0, r.jsx)("a", {
                                    href: "https://myshaadhilink.in",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "si-footer__link",
                                    children: "MyShaadhiLink"
                                })]
                            })]
                        }), (0, r.jsx)(D, {
                            src: "/assets/south-indian/gopuram-illustration-cropped.png",
                            alt: "South Indian temple gopuram",
                            width: 1240,
                            height: 721,
                            className: "si-footer__gopuram-img"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "si-footer__toran",
                        "aria-hidden": "true",
                        children: [1, 2, 1, 2, 1, 2, 1, 2].map((e, n) => (0, r.jsx)(D, {
                            src: "/assets/south-indian/toran-type-".concat(e, ".png"),
                            alt: "",
                            width: 517,
                            height: 916,
                            className: "si-footer__toran-element si-footer__toran-element--".concat(n)
                        }, n))
                    })]
                })
            }
            t(73160), t(75215), c.Ay.registerPlugin(d.u);
            var P = t(67161);
            t(66475), c.Ay.registerPlugin(d.u);
            let W = {
                "vishnu-praneetha-wedding-invitation": {
                    name: "SS Fotofactory",
                    logo: "/assets/vendor-logos/ss-fotofactory.jpg",
                    instagram: "https://www.instagram.com/ss_fotofactory",
                    tagline: "Award Winning Photographer",
                    description: "Capturing timeless moments across the globe — from Hyderabad to Dubai, the United States & the Maldives."
                }
            };

            function R() {
                let e = (0, a.useRef)(null),
                    {
                        slug: n
                    } = (0, s.d)(),
                    t = W[n];
                return t ? ((0, l.L)(() => {
                    c.Ay.set(".si-photog__eyebrow", {
                        y: 30,
                        opacity: 0
                    }), c.Ay.set(".si-photog__rule", {
                        scaleX: 0,
                        opacity: 0
                    }), c.Ay.set(".si-photog__heading", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".si-photog__card", {
                        y: 50,
                        opacity: 0,
                        scale: .96
                    }), c.Ay.set(".si-photog__logo-ring", {
                        scale: 0,
                        rotate: -180
                    }), c.Ay.set(".si-photog__name", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".si-photog__tagline", {
                        y: 12,
                        opacity: 0
                    }), c.Ay.set(".si-photog__divider", {
                        scaleX: 0,
                        opacity: 0
                    }), c.Ay.set(".si-photog__desc", {
                        y: 12,
                        opacity: 0
                    }), c.Ay.set(".si-photog__btn", {
                        y: 16,
                        opacity: 0,
                        scale: .92
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%"
                        }
                    }).to(".si-photog__eyebrow", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }).to(".si-photog__rule", {
                        scaleX: 1,
                        opacity: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.3").to(".si-photog__heading", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power3.out"
                    }, "-=0.3"), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".si-photog__card",
                            start: "top 88%"
                        }
                    }).to(".si-photog__card", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .7,
                        ease: "power3.out"
                    }).to(".si-photog__logo-ring", {
                        scale: 1,
                        rotate: 0,
                        duration: .6,
                        ease: "back.out(2)"
                    }, "-=0.4").to(".si-photog__name", {
                        y: 0,
                        opacity: 1,
                        duration: .45,
                        ease: "power2.out"
                    }, "-=0.25").to(".si-photog__tagline", {
                        y: 0,
                        opacity: 1,
                        duration: .35
                    }, "-=0.2").to(".si-photog__divider", {
                        scaleX: 1,
                        opacity: 1,
                        duration: .4,
                        ease: "power2.out"
                    }, "-=0.15").to(".si-photog__desc", {
                        y: 0,
                        opacity: 1,
                        duration: .4
                    }, "-=0.2").to(".si-photog__btn", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .45,
                        ease: "back.out(1.5)"
                    }, "-=0.2")
                }, {
                    scope: e
                }), (0, r.jsxs)("section", {
                    className: "si-photog",
                    ref: e,
                    children: [(0, r.jsx)("p", {
                        className: "si-photog__eyebrow",
                        children: "Captured By"
                    }), (0, r.jsxs)("div", {
                        className: "si-photog__rule",
                        "aria-hidden": "true",
                        children: [(0, r.jsx)("span", {
                            className: "si-photog__rule-line"
                        }), (0, r.jsx)("span", {
                            className: "si-photog__rule-diamond"
                        }), (0, r.jsx)("span", {
                            className: "si-photog__rule-line"
                        })]
                    }), (0, r.jsx)("h2", {
                        className: "si-photog__heading",
                        children: "The Photographer"
                    }), (0, r.jsxs)("div", {
                        className: "si-photog__card",
                        children: [(0, r.jsx)("div", {
                            className: "si-photog__logo-ring",
                            children: (0, r.jsx)(o.default, {
                                src: t.logo,
                                alt: t.name,
                                width: 100,
                                height: 100,
                                className: "si-photog__logo-img",
                                unoptimized: !0,
                                loading: "eager"
                            })
                        }), (0, r.jsx)("h3", {
                            className: "si-photog__name",
                            children: t.name
                        }), (0, r.jsx)("p", {
                            className: "si-photog__tagline",
                            children: t.tagline
                        }), (0, r.jsx)("span", {
                            className: "si-photog__divider",
                            "aria-hidden": "true"
                        }), (0, r.jsx)("p", {
                            className: "si-photog__desc",
                            children: t.description
                        }), (0, r.jsxs)("a", {
                            href: t.instagram,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "si-photog__btn",
                            children: [(0, r.jsx)(P.A, {
                                size: 15,
                                strokeWidth: 2
                            }), "View on Instagram"]
                        })]
                    })]
                })) : null
            }
            t(54347);
            let F = "/assets/south-indian",
                I = [{
                    cx: 150,
                    cy: 150
                }, {
                    cx: 192,
                    cy: 108
                }, {
                    cx: 192,
                    cy: 192
                }, {
                    cx: 108,
                    cy: 192
                }, {
                    cx: 108,
                    cy: 108
                }, {
                    cx: 150,
                    cy: 72
                }, {
                    cx: 228,
                    cy: 150
                }, {
                    cx: 150,
                    cy: 228
                }, {
                    cx: 72,
                    cy: 150
                }],
                G = ["M150,132 C162,112 162,82 150,72 C138,82 138,112 150,132", "M168,150 C188,138 218,138 228,150 C218,162 188,162 168,150", "M150,168 C138,188 138,218 150,228 C162,218 162,188 150,168", "M132,150 C112,162 82,162 72,150 C82,138 112,138 132,150"];

            function B(e) {
                let {
                    groomName: n,
                    brideName: s,
                    onOpen: d,
                    subtitle: p,
                    slug: u
                } = e, m = "suchith-and-aishwarya-wedding-invitation" === u, h = "sreeram-bhanu-priya-wedding-invitation" === u, g = "naveen-h-renuka-r-wedding-invitation" === u, _ = (0, a.useRef)(null), v = (0, a.useRef)(null), [y, f] = (0, a.useState)(!1), {
                    musicUrl: x,
                    toggle: b
                } = (0, i.G)();
                (0, l.L)(() => {
                    c.Ay.timeline({
                        defaults: {
                            ease: "power2.out"
                        }
                    }).from(".si-ec__garland", {
                        y: -40,
                        opacity: 0,
                        duration: .5
                    }).from(".si-ec__ganesha", {
                        y: 20,
                        opacity: 0,
                        duration: .4
                    }, "-=0.15").from(".si-ec__divider", {
                        scaleX: 0,
                        opacity: 0,
                        duration: .35
                    }, "-=0.1").from(".si-ec__text", {
                        y: 20,
                        opacity: 0,
                        duration: .4
                    }, "-=0.1").from(".si-ec__subtitle", {
                        y: 12,
                        opacity: 0,
                        duration: .35
                    }, "-=0.1").from(".si-envelope__cta", {
                        y: 15,
                        opacity: 0,
                        duration: .4
                    }, "-=0.1").from(".si-ec__gopuram-footer", {
                        y: 40,
                        opacity: 0,
                        duration: .6
                    }, "-=0.3");
                    let e = v.current;
                    e && e.querySelectorAll(".si-ec__kolam-ring, .si-ec__kolam-petal, .si-ec__kolam-outer").forEach(e => {
                        let n = e.getTotalLength();
                        c.Ay.set(e, {
                            strokeDasharray: n,
                            strokeDashoffset: n
                        })
                    })
                }, {
                    scope: _
                });
                let j = (0, a.useCallback)(() => {
                    if (y) return;
                    f(!0), x && b();
                    let e = _.current,
                        n = v.current;
                    if (!e) return void d();
                    let r = c.Ay.timeline({
                        onComplete: d
                    });
                    if (r.to(".si-envelope__cta", {
                            scale: 1.12,
                            opacity: 0,
                            duration: .3,
                            ease: "power2.in"
                        }), r.to(".si-ec__text, .si-ec__subtitle", {
                            y: -40,
                            opacity: 0,
                            duration: .4,
                            ease: "power2.in"
                        }, "-=0.15"), r.to(".si-ec__ganesha", {
                            y: -35,
                            opacity: 0,
                            duration: .35,
                            ease: "power2.in"
                        }, "<0.05"), r.to(".si-ec__divider", {
                            scaleX: 0,
                            opacity: 0,
                            duration: .3,
                            ease: "power2.in"
                        }, "<"), r.to(".si-ec__garland", {
                            y: -40,
                            opacity: 0,
                            duration: .3,
                            ease: "power2.in"
                        }, "-=0.2"), r.to(".si-ec__gopuram-footer", {
                            opacity: 0,
                            y: 25,
                            duration: .35
                        }, "<"), r.to(".si-ec__mandala", {
                            opacity: 0,
                            duration: .4
                        }, "<"), n) {
                        let e = n.querySelectorAll(".si-ec__kolam-dot");
                        r.fromTo(e, {
                            attr: {
                                r: 0
                            },
                            opacity: 0
                        }, {
                            attr: {
                                r: 3.5
                            },
                            opacity: .85,
                            duration: .35,
                            stagger: .04,
                            ease: "back.out(1.6)"
                        }, "-=0.15");
                        let a = n.querySelector(".si-ec__kolam-ring");
                        a && r.to(a, {
                            strokeDashoffset: 0,
                            opacity: 1,
                            duration: .5,
                            ease: "power1.inOut"
                        }, "-=0.1");
                        let s = n.querySelectorAll(".si-ec__kolam-petal");
                        r.to(s, {
                            strokeDashoffset: 0,
                            opacity: 1,
                            duration: .9,
                            stagger: .12,
                            ease: "power1.inOut"
                        }, "-=0.25");
                        let i = n.querySelector(".si-ec__kolam-outer");
                        i && r.to(i, {
                            strokeDashoffset: 0,
                            opacity: 1,
                            duration: .7,
                            ease: "power1.inOut"
                        }, "-=0.35"), r.to(n, {
                            filter: "drop-shadow(0 0 18px rgba(212,168,67,0.75))",
                            duration: .35,
                            ease: "power2.out"
                        }), r.call(() => {
                            Promise.resolve().then(t.bind(t, 71708)).then(e => {
                                (0, e.default)({
                                    particleCount: 70,
                                    spread: 360,
                                    origin: {
                                        x: .5,
                                        y: .5
                                    },
                                    colors: ["#D4A843", "#E8C874", "#B8860B", "#FFD700"],
                                    startVelocity: 14,
                                    gravity: .15,
                                    ticks: 70,
                                    shapes: ["circle"],
                                    scalar: .45
                                })
                            })
                        }, [], "-=0.1"), r.to(n, {
                            opacity: 0,
                            scale: 1.4,
                            duration: .45,
                            ease: "power2.in"
                        }, "+=0.15"), r.to(".si-ec__flash", {
                            opacity: .7,
                            scale: 2.5,
                            duration: .3,
                            ease: "power2.out"
                        }, "-=0.35"), r.to(".si-ec__flash", {
                            opacity: 0,
                            duration: .25,
                            ease: "power1.in"
                        })
                    }
                    r.to(".si-envelope-overlay", {
                        opacity: 0,
                        duration: .4,
                        ease: "power1.in"
                    }, "-=0.25"), r.set(".si-envelope-overlay", {
                        display: "none"
                    })
                }, [y, x, b, d]);
                return (0, r.jsxs)("div", {
                    className: "si-envelope-overlay".concat(m ? " si-envelope-overlay--sa-names" : "").concat(g ? " si-envelope-overlay--nr-names" : "").concat(h ? " si-envelope-overlay--sb-deity" : ""),
                    ref: _,
                    children: [m && (0, r.jsx)("style", {
                        children: '\n          .si-envelope-overlay--sa-names .si-envelope__names {\n            font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n            font-style: italic;\n            font-weight: 600;\n            font-size: 2.6rem;\n            letter-spacing: -0.005em;\n            line-height: 1.15;\n          }\n          .si-envelope-overlay--sa-names .si-envelope__names-and {\n            font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n            font-style: italic;\n            font-weight: 400;\n            color: var(--si-gold-dark, #B08A3D);\n            font-size: 0.85em;\n            letter-spacing: 0;\n            margin: 0 0.28em;\n            vertical-align: 0.04em;\n            display: inline-block;\n            line-height: 1;\n          }\n          @media (min-width: 768px) {\n            .si-envelope-overlay--sa-names .si-envelope__names {\n              font-size: 3.4rem;\n            }\n          }\n        '
                    }), g && (0, r.jsx)("style", {
                        children: '\n          .si-envelope-overlay--nr-names .si-envelope__names-cap {\n            font-family: var(--font-allura), "Allura", "Great Vibes", cursive;\n            font-weight: 400;\n            font-size: 1em;\n            display: inline-block;\n            line-height: 1;\n          }\n        '
                    }), h && (0, r.jsx)("style", {
                        children: "\n          .si-envelope-overlay--sb-deity .si-ec__ganesha {\n            gap: 0;\n          }\n          .si-envelope-overlay--sb-deity .si-ec__ganesha-img {\n            width: 100px;\n            margin-bottom: -10px;\n            position: relative;\n            z-index: 1;\n          }\n          .si-envelope-overlay--sb-deity .si-ec__blessing {\n            position: relative;\n            z-index: 0;\n          }\n          @media (min-width: 768px) {\n            .si-envelope-overlay--sb-deity .si-ec__ganesha-img {\n              width: 124px;\n              margin-bottom: -12px;\n            }\n          }\n        "
                    }), (0, r.jsx)("div", {
                        className: "si-ec__flash",
                        "aria-hidden": "true"
                    }), (0, r.jsxs)("svg", {
                        ref: v,
                        className: "si-ec__kolam",
                        viewBox: "0 0 300 300",
                        "aria-hidden": "true",
                        children: [I.map((e, n) => (0, r.jsx)("circle", {
                            className: "si-ec__kolam-dot",
                            cx: e.cx,
                            cy: e.cy,
                            r: 0
                        }, n)), (0, r.jsx)("path", {
                            className: "si-ec__kolam-ring",
                            d: "M150,132 A18,18 0 1,1 150,168 A18,18 0 1,1 150,132"
                        }), G.map((e, n) => (0, r.jsx)("path", {
                            className: "si-ec__kolam-petal",
                            d: e
                        }, n)), (0, r.jsx)("path", {
                            className: "si-ec__kolam-outer",
                            d: "M150,72 Q192,108 228,150 Q192,192 150,228 Q108,192 72,150 Q108,108 150,72"
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "si-ec__mandalas",
                        "aria-hidden": "true",
                        children: [(0, r.jsx)(o.default, {
                            src: "".concat(F, "/mandala-gold.png"),
                            alt: "",
                            width: 738,
                            height: 737,
                            className: "si-ec__mandala si-ec__mandala--top-right"
                        }), (0, r.jsx)(o.default, {
                            src: "".concat(F, "/mandala-gold.png"),
                            alt: "",
                            width: 738,
                            height: 737,
                            className: "si-ec__mandala si-ec__mandala--bottom-left"
                        }), (0, r.jsx)(o.default, {
                            src: "".concat(F, "/mandala-gold.png"),
                            alt: "",
                            width: 738,
                            height: 737,
                            className: "si-ec__mandala si-ec__mandala--bottom-right"
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "si-ec__garland",
                        "aria-hidden": "true",
                        children: [(0, r.jsx)(o.default, {
                            src: "".concat(F, "/garland-header.png"),
                            alt: "",
                            width: 1080,
                            height: 150,
                            className: "si-ec__garland-img",
                            priority: !0
                        }), (0, r.jsx)(o.default, {
                            src: "".concat(F, "/garland-header.png"),
                            alt: "",
                            width: 1080,
                            height: 150,
                            className: "si-ec__garland-img",
                            priority: !0
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "si-envelope-scene",
                        children: [(0, r.jsxs)("div", {
                            className: "si-ec__ganesha",
                            children: [(0, r.jsx)(o.default, {
                                src: h ? "".concat(F, "/venkateswara.png") : "".concat(F, "/ganesha.png"),
                                alt: h ? "Lord Venkateswara" : "Lord Ganesha",
                                width: h ? 2e3 : 1600,
                                height: h ? 2e3 : 1575,
                                className: "si-ec__ganesha-img",
                                priority: !0
                            }), (0, r.jsx)("p", {
                                className: "si-ec__blessing",
                                children: h ? "|| Sri Venkateswaraya Namah ||" : "|| Sri Ganeshaya Namah ||"
                            })]
                        }), (0, r.jsx)("div", {
                            className: "si-ec__divider",
                            children: (0, r.jsx)(o.default, {
                                src: "".concat(F, "/gold-divider.svg"),
                                alt: "",
                                width: 120,
                                height: 16,
                                className: "si-ec__divider-img"
                            })
                        }), (0, r.jsxs)("div", {
                            className: "si-ec__text",
                            children: [(0, r.jsx)("p", {
                                className: "si-envelope__label",
                                children: "You are invited to the wedding of"
                            }), (0, r.jsx)("h2", {
                                className: "si-envelope__names",
                                children: m ? (0, r.jsxs)(r.Fragment, {
                                    children: [n, (0, r.jsx)("span", {
                                        className: "si-envelope__names-and",
                                        children: "&"
                                    }), s]
                                }) : g ? (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("span", {
                                        className: "si-envelope__names-cap",
                                        children: n.charAt(0)
                                    }), n.slice(1), " & ", (0, r.jsx)("span", {
                                        className: "si-envelope__names-cap",
                                        children: s.charAt(0)
                                    }), s.slice(1)]
                                }) : "venkat-sanjay-thotapalli-niharika-jupally-wedding-invitation" === u ? (0, r.jsxs)(r.Fragment, {
                                    children: [s, " & ", n]
                                }) : (0, r.jsxs)(r.Fragment, {
                                    children: [n, " & ", s]
                                })
                            })]
                        }), p && (0, r.jsxs)("div", {
                            className: "si-ec__subtitle",
                            children: [(0, r.jsx)("span", {
                                className: "si-ec__subtitle-rule",
                                "aria-hidden": "true"
                            }), (0, r.jsx)("span", {
                                className: "si-ec__subtitle-text",
                                children: p
                            }), (0, r.jsx)("span", {
                                className: "si-ec__subtitle-rule",
                                "aria-hidden": "true"
                            })]
                        }), (0, r.jsx)("button", {
                            type: "button",
                            className: "si-envelope__cta",
                            onClick: j,
                            children: "Open Invitation"
                        })]
                    }), (0, r.jsx)("div", {
                        className: "si-ec__gopuram-footer",
                        "aria-hidden": "true",
                        children: (0, r.jsx)(o.default, {
                            src: "".concat(F, "/gopuram-illustration-cropped.png"),
                            alt: "",
                            width: 1240,
                            height: 721,
                            className: "si-ec__gopuram-img"
                        })
                    })]
                })
            }

            function V(e) {
                let {
                    groomName: n,
                    brideName: t
                } = e;
                return (0, a.useEffect)(() => {
                    let e = document.body.style.overflow,
                        n = document.body.style.touchAction;
                    return document.body.style.overflow = "hidden", document.body.style.touchAction = "none", () => {
                        document.body.style.overflow = e, document.body.style.touchAction = n
                    }
                }, []), (0, r.jsxs)("div", {
                    className: "ppl-overlay",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "ppl-heading",
                    onContextMenu: e => e.preventDefault(),
                    children: [(0, r.jsx)("div", {
                        className: "ppl-overlay__backdrop",
                        "aria-hidden": "true"
                    }), (0, r.jsxs)("div", {
                        className: "ppl-card",
                        children: [(0, r.jsx)("div", {
                            className: "ppl-card__warn",
                            "aria-hidden": "true",
                            children: "!"
                        }), (0, r.jsxs)("h1", {
                            id: "ppl-heading",
                            className: "ppl-card__names",
                            children: [n.toUpperCase(), " & ", t.toUpperCase()]
                        }), (0, r.jsx)("p", {
                            className: "ppl-card__message",
                            children: "PAYMENT PENDING"
                        }), (0, r.jsxs)("p", {
                            className: "ppl-card__message ppl-card__message--sub",
                            children: [n, " garu, please make the payment so that your guests can open your invitation. Payment is pending for the invitation designer."]
                        })]
                    })]
                })
            }

            function q(e) {
                let {
                    visible: n
                } = e, t = encodeURIComponent("Hi, I'm interested in the South Indian wedding invitation template (₹3,999). I'd like to order it.");
                return (0, r.jsxs)("a", {
                    href: "https://wa.me/919553143929?text=".concat(t),
                    className: "si-pricing-bar".concat(n ? " si-pricing-bar--visible" : ""),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    role: "complementary",
                    "aria-label": "Order South Indian template for ₹3,999",
                    children: [(0, r.jsx)("span", {
                        className: "si-pricing-bar__price",
                        children: "₹3,999"
                    }), (0, r.jsx)("span", {
                        className: "si-pricing-bar__divider"
                    }), (0, r.jsx)("span", {
                        className: "si-pricing-bar__label",
                        children: "Order Now"
                    })]
                })
            }
            t(2869), t(19108);
            var U = t(25366),
                O = t(62996);

            function Y() {
                let {
                    isPlaying: e,
                    toggle: n,
                    musicUrl: t
                } = (0, i.G)(), s = (0, a.useRef)(null), o = (0, a.useRef)(e);
                (0, a.useEffect)(() => {
                    o.current = e
                }, [e]);
                let l = (0, a.useCallback)(() => {
                    if (!t) return null;
                    let e = new U.Howl({
                        src: [t],
                        loop: !0,
                        volume: .3,
                        html5: !0
                    });
                    return e.on("play", () => {
                        o.current || e.stop()
                    }), e
                }, [t]);
                (0, a.useEffect)(() => {
                    let e = l();
                    return s.current = e, () => {
                        null == e || e.unload(), s.current = null
                    }
                }, [l]), (0, a.useEffect)(() => {
                    let n = s.current;
                    n && (e ? (n.volume(.3), n.play()) : n.stop())
                }, [e]), (0, O._)({
                    shouldPause: () => !!s.current && s.current.playing() && o.current,
                    pause: () => {
                        var e;
                        return null == (e = s.current) ? void 0 : e.pause()
                    },
                    resume: () => {
                        var e;
                        if (!o.current) return;
                        null == (e = s.current) || e.unload();
                        let n = l();
                        s.current = n, null == n || n.play()
                    }
                });
                let c = (0, a.useCallback)(() => {
                    e && s.current && s.current.stop(), n()
                }, [e, n]);
                return t ? (0, r.jsx)("button", {
                    type: "button",
                    className: "si-music-btn ".concat(e ? "si-music-btn--playing" : ""),
                    onClick: c,
                    "aria-label": e ? "Pause music" : "Play music",
                    children: (0, r.jsx)("svg", {
                        width: "20",
                        height: "20",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: e ? (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)("path", {
                                d: "M11 5L6 9H2v6h4l5 4V5z"
                            }), (0, r.jsx)("path", {
                                d: "M15.54 8.46a5 5 0 0 1 0 7.07"
                            }), (0, r.jsx)("path", {
                                d: "M19.07 4.93a10 10 0 0 1 0 14.14"
                            })]
                        }) : (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)("path", {
                                d: "M11 5L6 9H2v6h4l5 4V5z"
                            }), (0, r.jsx)("line", {
                                x1: "23",
                                y1: "9",
                                x2: "17",
                                y2: "15"
                            }), (0, r.jsx)("line", {
                                x1: "17",
                                y1: "9",
                                x2: "23",
                                y2: "15"
                            })]
                        })
                    })
                }) : null
            }
            t(24092);
            var H = t(12460);

            function J() {
                let {
                    weddingDetails: e,
                    coupleDetails: n
                } = (0, s.d)(), t = (null == n ? void 0 : n.groomFirstName) || "Groom", a = (null == n ? void 0 : n.brideFirstName) || "Bride", i = (null == e ? void 0 : e.weddingDateDisplay) || "", o = (null == e ? void 0 : e.weddingDate) || "", l = window.location.href, c = "You're invited to ".concat(t, " & ").concat(a, "'s wedding").concat(i ? " on ".concat(i) : "", "! \uD83D\uDC90"), d = async () => {
                    (0, H.s)({
                        event_type: "copy_link",
                        payload: {
                            url: l
                        }
                    });
                    try {
                        await navigator.clipboard.writeText(l)
                    } catch (n) {
                        let e = document.createElement("input");
                        e.value = l, document.body.appendChild(e), e.select(), document.execCommand("copy"), document.body.removeChild(e)
                    }
                };
                return (0, r.jsxs)("div", {
                    className: "si-share",
                    children: [(0, r.jsx)("p", {
                        className: "si-share__label",
                        children: "Share This Invitation"
                    }), (0, r.jsxs)("div", {
                        className: "si-share__buttons",
                        children: [(0, r.jsxs)("button", {
                            type: "button",
                            className: "si-share__btn si-share__btn--whatsapp",
                            onClick: () => {
                                (0, H.s)({
                                    event_type: "share_whatsapp",
                                    payload: {
                                        url: l
                                    }
                                });
                                let e = "https://wa.me/?text=".concat(encodeURIComponent(c + "\n" + l));
                                window.open(e, "_blank", "noopener,noreferrer")
                            },
                            "aria-label": "Share on WhatsApp",
                            children: [(0, r.jsx)("svg", {
                                width: "18",
                                height: "18",
                                viewBox: "0 0 24 24",
                                fill: "currentColor",
                                children: (0, r.jsx)("path", {
                                    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                })
                            }), "WhatsApp"]
                        }), o && (0, r.jsxs)("button", {
                            type: "button",
                            className: "si-share__btn si-share__btn--calendar",
                            onClick: () => {
                                if (!o) return;
                                (0, H.s)({
                                    event_type: "share_calendar",
                                    payload: {
                                        wedding_date: o
                                    }
                                });
                                let {
                                    hours: n,
                                    minutes: r
                                } = (0, g.vh)(null == e ? void 0 : e.weddingTime), s = (0, g.Y5)(o, n, r) || (0, g.Y5)(o, 9, 0), i = (0, g.Y5)(o, (n + 12) % 24, r) || (0, g.Y5)(o, 21, 0), l = "".concat(t, " & ").concat(a, "'s Wedding"), d = (null == e ? void 0 : e.venueCity) || "", p = new Blob([
                                    ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", "DTSTART:".concat(s), "DTEND:".concat(i), "SUMMARY:".concat(l), "LOCATION:".concat(d), "DESCRIPTION:".concat(c), "END:VEVENT", "END:VCALENDAR"].join("\r\n")
                                ], {
                                    type: "text/calendar"
                                }), u = URL.createObjectURL(p), m = document.createElement("a");
                                m.href = u, m.download = "".concat(t, "-").concat(a, "-wedding.ics"), m.click(), URL.revokeObjectURL(u)
                            },
                            "aria-label": "Add to calendar",
                            children: [(0, r.jsxs)("svg", {
                                width: "18",
                                height: "18",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [(0, r.jsx)("rect", {
                                    x: "3",
                                    y: "4",
                                    width: "18",
                                    height: "18",
                                    rx: "2",
                                    ry: "2"
                                }), (0, r.jsx)("line", {
                                    x1: "16",
                                    y1: "2",
                                    x2: "16",
                                    y2: "6"
                                }), (0, r.jsx)("line", {
                                    x1: "8",
                                    y1: "2",
                                    x2: "8",
                                    y2: "6"
                                }), (0, r.jsx)("line", {
                                    x1: "3",
                                    y1: "10",
                                    x2: "21",
                                    y2: "10"
                                })]
                            }), "Add to Calendar"]
                        }), (0, r.jsxs)("button", {
                            type: "button",
                            className: "si-share__btn si-share__btn--copy",
                            onClick: d,
                            "aria-label": "Copy invitation link",
                            children: [(0, r.jsxs)("svg", {
                                width: "18",
                                height: "18",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [(0, r.jsx)("path", {
                                    d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                                }), (0, r.jsx)("path", {
                                    d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                                })]
                            }), "Copy Link"]
                        })]
                    })]
                })
            }
            t(15346), t(43949);
            let X = "/assets/south-indian";

            function Q() {
                return (0, r.jsxs)("div", {
                    className: "si-deco",
                    "aria-hidden": "true",
                    children: [(0, r.jsx)(o.default, {
                        src: "".concat(X, "/mandala-gold.png"),
                        alt: "",
                        width: 738,
                        height: 737,
                        className: "si-deco__item si-deco__mandala-right"
                    }), (0, r.jsx)(o.default, {
                        src: "".concat(X, "/lotus.png"),
                        alt: "",
                        width: 600,
                        height: 600,
                        className: "si-deco__item si-deco__lotus-left"
                    }), (0, r.jsx)(o.default, {
                        src: "".concat(X, "/mandala-gold.png"),
                        alt: "",
                        width: 738,
                        height: 737,
                        className: "si-deco__item si-deco__mandala-left"
                    }), (0, r.jsx)(o.default, {
                        src: "".concat(X, "/kalash-pot.png"),
                        alt: "",
                        width: 200,
                        height: 300,
                        className: "si-deco__item si-deco__kalash-right"
                    })]
                })
            }

            function $(e) {
                let {
                    children: n,
                    className: t,
                    y: s = 40,
                    duration: i = .8,
                    delay: o = 0
                } = e, d = (0, a.useRef)(null);
                return (0, l.L)(() => {
                    d.current && c.Ay.from(d.current, {
                        y: s,
                        opacity: 0,
                        duration: i,
                        delay: o,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: d.current,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    })
                }, {
                    scope: d
                }), (0, r.jsx)("div", {
                    ref: d,
                    className: t,
                    children: n
                })
            }
            c.Ay.registerPlugin(d.u);
            var Z = t(21089),
                K = t.n(Z),
                ee = t(18931),
                en = t.n(ee),
                et = t(16204),
                er = t.n(et),
                ea = t(2674),
                es = t.n(ea),
                ei = t(77476),
                eo = t.n(ei);

            function el(e) {
                var n, l, p;
                let {
                    invitation: m,
                    guestName: g,
                    embed: _ = !1,
                    embedDelay: v = 0,
                    demo: f = !1
                } = e, {
                    sectionVisibility: x,
                    backgroundMusic: b,
                    coupleDetails: j
                } = m, N = _ ? null : null != (p = null == b || null == (l = b.musicFile) || null == (n = l.node) ? void 0 : n.mediaItemUrl) ? p : null, [A, T] = (0, a.useState)(!1), [z, D] = (0, a.useState)(""), [P, W] = (0, a.useState)(""), [F, I] = (0, a.useState)(!1), [G, U] = (0, a.useState)(!1), [O, H] = (0, a.useState)(""), X = (null == j ? void 0 : j.groomFirstName) || "Groom", Z = (null == j ? void 0 : j.brideFirstName) || "Bride", ee = m.brideFirst ? Z : X, et = m.brideFirst ? X : Z, ea = "praneeth-srathabdhi-wedding-invitation" === m.slug, ei = "rohith-vedasri-wedding-invitation" === m.slug, el = "vamshi-mounika-wedding-invitation" === m.slug, ec = "santhosh-indraja-wedding-invitation" === m.slug, ed = "naveen-h-renuka-r-wedding-invitation" === m.slug, ep = "ca-phanitej-raja-vibha-b-g-wedding-invitation" === m.slug, eu = "sreeram-bhanu-priya-wedding-invitation" === m.slug, em = [K().variable, en().variable, er().variable, es().variable, eo().variable].join(" ");
                (0, a.useEffect)(() => {
                    let e = null,
                        n = null;
                    return Promise.resolve().then(t.bind(t, 92691)).then(t => {
                        (e = new t.default({
                            duration: 1.18,
                            easing: e => 1 - Math.pow(1 - e, 3),
                            touchMultiplier: 1.24,
                            wheelMultiplier: .92
                        })).on("scroll", d.u.update), n = n => {
                            e.raf(1e3 * n)
                        }, c.Ay.ticker.add(n), c.Ay.ticker.lagSmoothing(0);
                        let r = () => {
                            requestAnimationFrame(() => d.u.refresh())
                        };
                        r(), window.addEventListener("load", r)
                    }), () => {
                        n && c.Ay.ticker.remove(n), e && e.destroy()
                    }
                }, []);
                let eh = (0, a.useRef)(null),
                    eg = (0, a.useRef)(null),
                    e_ = (0, a.useRef)(!0);
                return (0, a.useEffect)(() => {
                    if (!_) return;
                    let e = () => {
                            eh.current && clearTimeout(eh.current), eg.current && cancelAnimationFrame(eg.current)
                        },
                        n = e => new Promise(n => {
                            eh.current = setTimeout(() => {
                                e_.current || n()
                            }, e)
                        }),
                        t = async () => {
                            if (e_.current || (await n(4500), e_.current)) return;
                            let e = document.querySelector(".si-envelope__cta");
                            if (!e) return;
                            let r = e.getBoundingClientRect(),
                                a = document.createElement("div");
                            if (a.style.cssText = "\n        position: fixed;\n        left: ".concat(r.left + r.width / 2, "px;\n        top: ").concat(r.top + r.height / 2, "px;\n        width: 48px;\n        height: 48px;\n        border-radius: 50%;\n        background: rgba(255,255,255,0.55);\n        transform: translate(-50%,-50%) scale(0);\n        pointer-events: none;\n        z-index: 9999;\n      "), a.animate([{
                                    transform: "translate(-50%,-50%) scale(0)",
                                    opacity: "1"
                                }, {
                                    transform: "translate(-50%,-50%) scale(2.5)",
                                    opacity: "0"
                                }], {
                                    duration: 500,
                                    easing: "ease-out",
                                    fill: "forwards"
                                }), document.body.appendChild(a), setTimeout(() => a.remove(), 600), await n(400), !e_.current && (e.click(), await n(3800), !e_.current) && (await new Promise(e => {
                                    let n = document.documentElement.scrollHeight - window.innerHeight;
                                    if (n <= 0) return void e();
                                    let t = n / 45,
                                        r = 0,
                                        a = performance.now(),
                                        s = i => {
                                            if (e_.current) return;
                                            let o = (i - a) / 1e3;
                                            if (a = i, (r += t * o) >= n) {
                                                window.scrollTo(0, n), e();
                                                return
                                            }
                                            window.scrollTo(0, r), eg.current = requestAnimationFrame(s)
                                        };
                                    a = performance.now(), eg.current = requestAnimationFrame(s)
                                }), !e_.current) && (await n(2500), !e_.current)) window.scrollTo(0, 0), await n(200), !e_.current && (T(!1), await n(800), e_.current || t())
                        },
                        r = n => {
                            "embedStart" === n.data ? (e_.current = !0, e(), window.scrollTo(0, 0), T(!1), setTimeout(() => {
                                e_.current = !1, t()
                            }, 500)) : "embedStop" === n.data && (e_.current = !0, e(), window.scrollTo(0, 0), T(!1))
                        };
                    return window.addEventListener("message", r), () => {
                        e_.current = !0, e(), window.removeEventListener("message", r)
                    }
                }, [_]), (0, r.jsx)(s.A, {
                    invitation: m,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: N,
                        children: (0, r.jsxs)("div", {
                            className: "south-indian ".concat(em).concat(_ ? " south-indian--embed" : "").concat(ec && !_ ? " south-indian--payment-locked" : "").concat(ed ? " south-indian--nr" : ""),
                            children: [ed && (0, r.jsx)("style", {
                                children: "\n              .south-indian--nr .si-music-btn {\n                right: auto;\n                left: 24px;\n              }\n            "
                            }), _ && (0, r.jsx)("style", {
                                children: "\n              html, body { scrollbar-width: none; -ms-overflow-style: none; overflow-x: hidden; }\n              html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n            "
                            }), (0, r.jsx)(Q, {}), ei && (0, r.jsx)("style", {
                                children: '\n              .si-gallery__grid[data-count="1"] .si-gallery__item {\n                aspect-ratio: unset;\n              }\n              .si-gallery__grid[data-count="1"] .si-gallery__photo {\n                height: auto;\n                display: block;\n                object-fit: unset;\n              }\n            '
                            }), ec && !_ && (0, r.jsx)(V, {
                                groomName: ee,
                                brideName: et
                            }), !A && (0, r.jsx)(B, {
                                groomName: ee,
                                brideName: et,
                                onOpen: () => T(!0),
                                subtitle: ea ? "Sasanapuri's Wedding Invitation" : void 0,
                                slug: m.slug
                            }), (null == x ? void 0 : x.showHero) !== !1 && (0, r.jsx)(u, {
                                guestName: g
                            }), (0, r.jsx)("div", {
                                className: "si-deco-divider",
                                "aria-hidden": "true",
                                children: (0, r.jsx)(o.default, {
                                    src: "/assets/south-indian/baraat-procession-clean.png",
                                    alt: "",
                                    width: 478,
                                    height: 243,
                                    className: "si-deco-divider__img"
                                })
                            }), (null == x ? void 0 : x.showCouple) !== !1 && (0, r.jsx)(h, {}), el && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("style", {
                                    children: '\n                .vm-block {\n                  width: 100%;\n                  max-width: var(--si-max-section);\n                  margin: 0 auto;\n                  padding: var(--si-space-3) var(--si-padding-x-mobile) var(--si-space-2);\n                  text-align: center;\n                  color: var(--si-brown);\n                }\n                @media (min-width: 768px) {\n                  .vm-block {\n                    max-width: var(--si-max-content);\n                    padding: var(--si-space-4) var(--si-padding-x-tablet) var(--si-space-3);\n                  }\n                }\n\n                /* Hashtag composition — mirrors footer inscription style */\n                .vm-block__hashtag {\n                  display: flex;\n                  flex-direction: column;\n                  align-items: center;\n                  gap: 6px;\n                  margin: 0 auto var(--si-space-5);\n                }\n                .vm-block__lead {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 0.875rem;\n                  color: var(--si-brown-light);\n                  letter-spacing: 0.02em;\n                  margin: 0;\n                }\n                .vm-block__row {\n                  display: inline-flex;\n                  align-items: center;\n                  gap: 12px;\n                }\n                .vm-block__row::before,\n                .vm-block__row::after {\n                  content: "";\n                  width: 28px;\n                  height: 1px;\n                  background: linear-gradient(90deg, transparent, var(--si-gold) 50%, transparent);\n                }\n                .vm-block__tag {\n                  font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n                  font-weight: 700;\n                  font-size: 1.05rem;\n                  letter-spacing: -0.005em;\n                  color: var(--si-maroon);\n                  line-height: 1.1;\n                  margin: 0;\n                }\n                .vm-block__tag-hash {\n                  font-family: var(--font-great-vibes), "Great Vibes", cursive;\n                  font-weight: 400;\n                  font-size: 1.55rem;\n                  line-height: 1;\n                  color: var(--si-gold-dark);\n                  vertical-align: -3px;\n                  margin-right: 2px;\n                }\n\n                /* Courtesy notes — inline, no box */\n                .vm-block__notes {\n                  display: flex;\n                  flex-direction: column;\n                  align-items: center;\n                  gap: var(--si-space-2);\n                  margin: 0 auto;\n                }\n                .vm-block__note {\n                  margin: 0;\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-size: 1.0625rem;\n                  color: var(--si-brown);\n                  line-height: 1.5;\n                  letter-spacing: 0.005em;\n                }\n                .vm-block__note em {\n                  color: var(--si-maroon);\n                  font-style: italic;\n                  font-weight: 500;\n                }\n                .vm-block__divider {\n                  display: inline-flex;\n                  align-items: center;\n                  gap: 10px;\n                  line-height: 1;\n                  user-select: none;\n                }\n                .vm-block__divider::before,\n                .vm-block__divider::after {\n                  content: "";\n                  width: 36px;\n                  height: 1px;\n                  background: linear-gradient(90deg, transparent, var(--si-gold) 50%, transparent);\n                }\n                .vm-block__divider-mark {\n                  width: 5px;\n                  height: 5px;\n                  background: var(--si-gold);\n                  transform: rotate(45deg);\n                  display: inline-block;\n                }\n\n                @media (min-width: 768px) {\n                  .vm-block__lead { font-size: 0.9375rem; }\n                  .vm-block__tag { font-size: 1.25rem; }\n                  .vm-block__tag-hash { font-size: 1.85rem; vertical-align: -4px; }\n                  .vm-block__row::before,\n                  .vm-block__row::after { width: 40px; }\n                  .vm-block__note { font-size: 1.125rem; }\n                  .vm-block__divider::before,\n                  .vm-block__divider::after { width: 48px; }\n                }\n              '
                                }), (0, r.jsxs)("section", {
                                    className: "vm-block",
                                    "aria-label": "Wedding hashtag and guest notes",
                                    children: [(0, r.jsxs)("div", {
                                        className: "vm-block__hashtag",
                                        "aria-label": "Wedding hashtag",
                                        children: [(0, r.jsx)("p", {
                                            className: "vm-block__lead",
                                            children: "share their joy with"
                                        }), (0, r.jsx)("span", {
                                            className: "vm-block__row",
                                            children: (0, r.jsxs)("span", {
                                                className: "vm-block__tag",
                                                children: [(0, r.jsx)("span", {
                                                    className: "vm-block__tag-hash",
                                                    "aria-hidden": "true",
                                                    children: "#"
                                                }), "VamnikaVaibhogam"]
                                            })
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "vm-block__notes",
                                        role: "note",
                                        children: [(0, r.jsxs)("p", {
                                            className: "vm-block__note",
                                            children: ["Kindly ", (0, r.jsx)("em", {
                                                children: "arrive 30 minutes early"
                                            }), " for the welcome rituals."]
                                        }), (0, r.jsx)("span", {
                                            className: "vm-block__divider",
                                            "aria-hidden": "true",
                                            children: (0, r.jsx)("span", {
                                                className: "vm-block__divider-mark"
                                            })
                                        }), (0, r.jsxs)("p", {
                                            className: "vm-block__note",
                                            children: [(0, r.jsx)("em", {
                                                children: "Traditional attire"
                                            }), " is warmly encouraged."]
                                        })]
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "si-deco-divider",
                                "aria-hidden": "true",
                                children: (0, r.jsx)(o.default, {
                                    src: "/assets/south-indian/twin-elephants-clean.png",
                                    alt: "",
                                    width: 1054,
                                    height: 599,
                                    className: "si-deco-divider__img si-deco-divider__img--elephants"
                                })
                            }), eu && !_ && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("style", {
                                    children: '\n                /* ── Section wrapper ── */\n                .sb-greet {\n                  width: 100%;\n                  padding: var(--si-space-8) var(--si-padding-x-mobile) var(--si-space-10);\n                  text-align: center;\n                }\n                @media (min-width: 640px) {\n                  .sb-greet { padding-left: var(--si-padding-x-tablet); padding-right: var(--si-padding-x-tablet); }\n                }\n\n                /* ── Section header ── */\n                .sb-greet__eyebrow {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 0.8125rem;\n                  color: var(--si-gold-dark);\n                  letter-spacing: 0.14em;\n                  text-transform: uppercase;\n                  margin: 0 0 8px;\n                }\n                .sb-greet__heading {\n                  font-family: var(--font-great-vibes), "Great Vibes", cursive;\n                  font-size: clamp(2.4rem, 7vw, 3.2rem);\n                  color: var(--si-maroon);\n                  margin: 0 0 10px;\n                  line-height: 1.15;\n                }\n                .sb-greet__sub {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-size: 1.0625rem;\n                  color: var(--si-brown-light);\n                  margin: 0 auto var(--si-space-5);\n                  max-width: 360px;\n                  line-height: 1.6;\n                }\n\n                /* ── Parchment card ── */\n                .sb-greet__card {\n                  position: relative;\n                  max-width: 520px;\n                  margin: 0 auto;\n                  background: var(--si-bg-cream-dark);\n                  border: 1px solid var(--si-gold-light);\n                  border-radius: 4px;\n                  box-shadow:\n                    0 0 0 4px var(--si-bg-cream-dark),\n                    0 0 0 5px var(--si-gold-light),\n                    0 8px 32px rgba(61, 28, 0, 0.12);\n                  padding: var(--si-space-5) var(--si-space-5) var(--si-space-4);\n                  text-align: left;\n                }\n\n                /* top ornament */\n                .sb-greet__ornament {\n                  display: flex;\n                  align-items: center;\n                  justify-content: center;\n                  gap: 10px;\n                  margin-bottom: var(--si-space-4);\n                }\n                .sb-greet__ornament-line {\n                  flex: 1;\n                  height: 1px;\n                  background: linear-gradient(90deg, transparent, var(--si-gold) 60%, transparent);\n                }\n                .sb-greet__ornament-diamond {\n                  width: 7px;\n                  height: 7px;\n                  background: var(--si-gold);\n                  transform: rotate(45deg);\n                  flex-shrink: 0;\n                }\n\n                /* ── From row ── */\n                .sb-greet__from-row {\n                  display: flex;\n                  align-items: center;\n                  gap: 10px;\n                  border-bottom: 1px solid var(--si-gold-light);\n                  padding-bottom: 14px;\n                  margin-bottom: 0;\n                }\n                .sb-greet__from-label {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 1.0625rem;\n                  color: var(--si-brown-light);\n                  white-space: nowrap;\n                  flex-shrink: 0;\n                  user-select: none;\n                  line-height: 1;\n                }\n                .sb-greet__name-input {\n                  flex: 1;\n                  min-width: 0;\n                  background: transparent;\n                  border: none;\n                  outline: none;\n                  font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n                  font-size: 1.0625rem;\n                  font-weight: 600;\n                  color: var(--si-maroon);\n                  padding: 0;\n                  line-height: 1;\n                }\n                .sb-greet__name-input::placeholder {\n                  color: #3D1C00;\n                  opacity: 1;\n                  font-weight: 500;\n                  font-style: normal;\n                }\n\n                /* ── Message textarea ── */\n                .sb-greet__textarea {\n                  width: 100%;\n                  min-height: 200px;\n                  background: transparent;\n                  border: none;\n                  outline: none;\n                  resize: none;\n                  padding: var(--si-space-3) 0 var(--si-space-2);\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-size: 1.125rem;\n                  color: var(--si-brown);\n                  line-height: 1.75;\n                  box-sizing: border-box;\n                  display: block;\n                }\n                .sb-greet__textarea::placeholder {\n                  color: #3D1C00;\n                  opacity: 1;\n                  font-style: normal;\n                  font-weight: 400;\n                }\n\n                /* ── Card footer: submit ── */\n                .sb-greet__card-footer {\n                  border-top: 1px solid var(--si-gold-light);\n                  padding-top: var(--si-space-3);\n                  display: flex;\n                  align-items: center;\n                  justify-content: space-between;\n                  gap: var(--si-space-3);\n                }\n                .sb-greet__hint {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 0.875rem;\n                  color: var(--si-gold-dark);\n                  margin: 0;\n                  line-height: 1.4;\n                }\n                .sb-greet__submit {\n                  flex-shrink: 0;\n                  background: var(--si-maroon);\n                  color: #fff;\n                  border: none;\n                  border-radius: 4px;\n                  padding: 12px 28px;\n                  font-family: var(--font-jakarta), sans-serif;\n                  font-size: 0.8125rem;\n                  font-weight: 600;\n                  letter-spacing: 0.1em;\n                  text-transform: uppercase;\n                  cursor: pointer;\n                  transition: opacity 160ms ease, transform 160ms ease;\n                  white-space: nowrap;\n                }\n                .sb-greet__submit:disabled { opacity: 0.45; cursor: not-allowed; }\n                .sb-greet__submit:not(:disabled):hover { opacity: 0.86; transform: translateY(-1px); }\n\n                .sb-greet__error {\n                  font-family: var(--font-jakarta), sans-serif;\n                  font-size: 0.8125rem;\n                  color: #c53030;\n                  margin: var(--si-space-2) 0 0;\n                  text-align: center;\n                }\n\n                /* ── Success state ── */\n                .sb-greet__success {\n                  max-width: 520px;\n                  margin: 0 auto;\n                  background: var(--si-bg-cream-dark);\n                  border: 1px solid var(--si-gold-light);\n                  border-radius: 4px;\n                  box-shadow:\n                    0 0 0 4px var(--si-bg-cream-dark),\n                    0 0 0 5px var(--si-gold-light),\n                    0 8px 32px rgba(61, 28, 0, 0.10);\n                  padding: var(--si-space-6) var(--si-space-5);\n                  text-align: center;\n                  display: flex;\n                  flex-direction: column;\n                  align-items: center;\n                  gap: var(--si-space-2);\n                }\n                .sb-greet__success-seal {\n                  width: 48px;\n                  height: 48px;\n                  background: var(--si-maroon);\n                  border-radius: 50%;\n                  display: flex;\n                  align-items: center;\n                  justify-content: center;\n                  margin-bottom: 4px;\n                }\n                .sb-greet__success-seal svg { display: block; }\n                .sb-greet__success-text {\n                  font-family: var(--font-playfair), "Playfair Display", Georgia, serif;\n                  font-size: 1.3125rem;\n                  color: var(--si-maroon);\n                  margin: 0;\n                  line-height: 1.3;\n                }\n                .sb-greet__success-sub {\n                  font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;\n                  font-style: italic;\n                  font-size: 1rem;\n                  color: var(--si-brown-light);\n                  margin: 0;\n                }\n              '
                                }), (0, r.jsxs)("section", {
                                    className: "si-section sb-greet",
                                    "aria-label": "Send your wishes",
                                    children: [(0, r.jsx)("p", {
                                        className: "sb-greet__eyebrow",
                                        children: "A moment just for them"
                                    }), (0, r.jsx)("h2", {
                                        className: "sb-greet__heading",
                                        children: "Send Your Wishes"
                                    }), (0, r.jsx)("p", {
                                        className: "sb-greet__sub",
                                        children: "A special greeting or secret message, delivered straight to Sreeram & Bhanu Priya."
                                    }), F ? (0, r.jsxs)("div", {
                                        className: "sb-greet__success",
                                        children: [(0, r.jsx)("div", {
                                            className: "sb-greet__success-seal",
                                            "aria-hidden": "true",
                                            children: (0, r.jsx)("svg", {
                                                width: "22",
                                                height: "22",
                                                viewBox: "0 0 22 22",
                                                fill: "none",
                                                children: (0, r.jsx)("path", {
                                                    d: "M4 11.5L9 16.5L18 6",
                                                    stroke: "#D4A843",
                                                    strokeWidth: "2.2",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })
                                            })
                                        }), (0, r.jsx)("p", {
                                            className: "sb-greet__success-text",
                                            children: "Your wish has been delivered!"
                                        }), (0, r.jsx)("p", {
                                            className: "sb-greet__success-sub",
                                            children: "Sreeram & Bhanu Priya will cherish it forever."
                                        })]
                                    }) : (0, r.jsxs)("form", {
                                        onSubmit: async e => {
                                            if (e.preventDefault(), z.trim() && P.trim()) {
                                                U(!0), H("");
                                                try {
                                                    let e = await fetch("/api/greetings/submit", {
                                                        method: "POST",
                                                        headers: {
                                                            "Content-Type": "application/json"
                                                        },
                                                        body: JSON.stringify({
                                                            senderName: z.trim(),
                                                            message: P.trim(),
                                                            toEmail: "narayanabhanuforever@gmail.com"
                                                        })
                                                    });
                                                    if (e.ok) I(!0);
                                                    else {
                                                        let n = await e.json().catch(() => ({}));
                                                        H(n.error || "Something went wrong. Please try again.")
                                                    }
                                                } catch (e) {
                                                    H("Network error. Please try again.")
                                                } finally {
                                                    U(!1)
                                                }
                                            }
                                        },
                                        children: [(0, r.jsxs)("div", {
                                            className: "sb-greet__card",
                                            children: [(0, r.jsxs)("div", {
                                                className: "sb-greet__ornament",
                                                "aria-hidden": "true",
                                                children: [(0, r.jsx)("span", {
                                                    className: "sb-greet__ornament-line"
                                                }), (0, r.jsx)("span", {
                                                    className: "sb-greet__ornament-diamond"
                                                }), (0, r.jsx)("span", {
                                                    className: "sb-greet__ornament-line"
                                                })]
                                            }), (0, r.jsxs)("div", {
                                                className: "sb-greet__from-row",
                                                children: [(0, r.jsx)("span", {
                                                    className: "sb-greet__from-label",
                                                    children: "From —"
                                                }), (0, r.jsx)("input", {
                                                    id: "greet-name",
                                                    type: "text",
                                                    className: "sb-greet__name-input",
                                                    value: z,
                                                    onChange: e => D(e.target.value),
                                                    required: !0,
                                                    placeholder: "your name",
                                                    autoComplete: "name"
                                                })]
                                            }), (0, r.jsx)("textarea", {
                                                id: "greet-msg",
                                                className: "sb-greet__textarea",
                                                value: P,
                                                onChange: e => W(e.target.value),
                                                required: !0,
                                                placeholder: "Write your wishes or a secret message for the couple…"
                                            }), (0, r.jsxs)("div", {
                                                className: "sb-greet__card-footer",
                                                children: [(0, r.jsx)("p", {
                                                    className: "sb-greet__hint",
                                                    children: "Only the couple will see this."
                                                }), (0, r.jsx)("button", {
                                                    type: "submit",
                                                    className: "sb-greet__submit",
                                                    disabled: !z.trim() || !P.trim() || G,
                                                    children: G ? "Sending…" : "Send Wishes"
                                                })]
                                            })]
                                        }), O && (0, r.jsx)("p", {
                                            className: "sb-greet__error",
                                            children: O
                                        })]
                                    })]
                                })]
                            }), (null == x ? void 0 : x.showEvents) !== !1 && (0, r.jsx)(y, {}), ec ? (0, r.jsxs)(r.Fragment, {
                                children: [(null == x ? void 0 : x.showGallery) !== !1 && (0, r.jsx)(k, {}), (null == x ? void 0 : x.showCountdown) !== !1 && (0, r.jsx)(w, {})]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(null == x ? void 0 : x.showCountdown) !== !1 && (0, r.jsx)(w, {}), (null == x ? void 0 : x.showGallery) !== !1 && (0, r.jsx)(k, {})]
                            }), (0, r.jsx)($, {
                                children: (0, r.jsx)(C, {})
                            }), (null == x ? void 0 : x.showVenue) !== !1 && (0, r.jsx)(S, {}), (null == x ? void 0 : x.showRsvp) !== !1 && (0, r.jsx)(L, {}), (0, r.jsx)($, {
                                children: (0, r.jsx)(M, {})
                            }), !_ && (0, r.jsx)($, {
                                children: (0, r.jsx)(J, {})
                            }), (0, r.jsx)(R, {}), (0, r.jsx)(E, {}), !_ && ep && (0, r.jsx)("button", {
                                type: "button",
                                className: "si-scroll-cue-btn",
                                "aria-label": "Scroll down",
                                onClick: () => window.scrollBy({
                                    top: .88 * window.innerHeight,
                                    behavior: "smooth"
                                }),
                                children: (0, r.jsx)("span", {
                                    className: "si-scroll-cue-btn__mouse",
                                    "aria-hidden": "true",
                                    children: (0, r.jsx)("span", {
                                        className: "si-scroll-cue-btn__wheel"
                                    })
                                })
                            }), !_ && (0, r.jsx)(Y, {}), !_ && f && (0, r.jsx)(q, {
                                visible: A
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u)
        },
        60690: (e, n, t) => {
            Promise.resolve().then(t.bind(t, 46773)), Promise.resolve().then(t.bind(t, 4826)), Promise.resolve().then(t.bind(t, 56347)), Promise.resolve().then(t.bind(t, 98420)), Promise.resolve().then(t.bind(t, 19804)), Promise.resolve().then(t.bind(t, 58737)), Promise.resolve().then(t.bind(t, 78270))
        },
        61817: (e, n, t) => {
            "use strict";
            async function r(e) {
                let {
                    rsvpEmail: n,
                    rsvpSubject: t,
                    invitationSlug: r,
                    formData: a
                } = e;
                try {
                    var s;
                    let e = await fetch("/api/rsvp/submit", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            invitationSlug: r,
                            rsvpEmail: n,
                            rsvpSubject: t,
                            name: a.name,
                            attending: a.attending,
                            adults: null != (s = a.adults) ? s : a.guests,
                            kids: a.kids,
                            phone: a.phone,
                            email: a.email,
                            message: a.message,
                            dietary: a.dietary,
                            accommodation: a.accommodation,
                            events: a.events
                        })
                    });
                    if (!e.ok) {
                        let n = await e.json().catch(() => ({}));
                        return {
                            success: !1,
                            error: n.error || "Failed to send RSVP. Please try again."
                        }
                    }
                    return {
                        success: !0
                    }
                } catch (e) {
                    return {
                        success: !1,
                        error: "Network error. Please check your connection and try again."
                    }
                }
            }
            t.d(n, {
                A: () => r
            })
        },
        61874: () => {},
        62889: () => {},
        62932: () => {},
        62994: (e, n, t) => {
            "use strict";
            t.d(n, {
                A: () => o,
                G: () => i
            });
            var r = t(95155),
                a = t(12115);
            let s = (0, a.createContext)({
                isPlaying: !1,
                toggle: () => {},
                musicUrl: null
            });

            function i() {
                return (0, a.useContext)(s)
            }

            function o(e) {
                let {
                    musicUrl: n,
                    children: t
                } = e, [i, o] = (0, a.useState)(!1);
                return (0, r.jsx)(s.Provider, {
                    value: {
                        isPlaying: i,
                        toggle: () => {
                            o(e => !e)
                        },
                        musicUrl: n
                    },
                    children: t
                })
            }
        },
        62996: (e, n, t) => {
            "use strict";
            t.d(n, {
                _: () => o
            });
            var r = t(12115);

            function a(e) {
                let n = {
                        domEls: 0,
                        howls: 0,
                        nodes: 0,
                        howlerGlobal: !1
                    },
                    t = [];
                "undefined" != typeof document && document.querySelectorAll("audio, video").forEach(t => {
                    if ("true" !== t.dataset.keepUnmuted) {
                        if (t.muted = e, e) try {
                            t.pause()
                        } catch (e) {}
                        n.domEls++
                    }
                }); {
                    let r = window.Howler;
                    if (r) {
                        try {
                            r.mute(e), n.howlerGlobal = !0
                        } catch (e) {}
                        Array.isArray(r._howls) && r._howls.forEach(r => {
                            try {
                                r.mute(e)
                            } catch (e) {}
                            if (e) try {
                                r.pause()
                            } catch (e) {}
                            n.howls++, Array.isArray(r._sounds) && r._sounds.forEach(r => {
                                let a = r._node;
                                if (a) {
                                    n.nodes++;
                                    try {
                                        a.muted = e
                                    } catch (e) {}
                                    if (e) {
                                        try {
                                            a.volume = 0
                                        } catch (e) {}
                                        try {
                                            a.pause()
                                        } catch (e) {}
                                        t.push("node{paused=".concat(a.paused, ",muted=").concat(a.muted, ",vol=").concat(a.volume, ",t=").concat(a.currentTime.toFixed(1), "}"))
                                    }
                                }
                            })
                        })
                    }
                }
                return { ...n,
                    nodeStates: t
                }
            }
            let s = null,
                i = 0;

            function o(e) {
                let n = (0, r.useRef)(e),
                    t = (0, r.useRef)(!1);
                (0, r.useEffect)(() => {
                    n.current = e
                }), (0, r.useEffect)(() => {
                    let e = (s || (s = function() {
                            if ("undefined" == typeof document || ! function() {
                                    try {
                                        let e = new URL(window.location.href);
                                        return "audio" === e.searchParams.get("debug")
                                    } catch (e) {
                                        return !1
                                    }
                                }()) return null;
                            let e = document.getElementById("__audio_debug_panel__");
                            e && e.remove();
                            let n = document.createElement("div");
                            n.id = "__audio_debug_panel__", n.style.cssText = "position:fixed;top:8px;left:8px;right:8px;z-index:99999;background:rgba(0,0,0,0.88);color:#00ff7f;font:11px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;padding:8px 10px;border-radius:8px;max-height:40vh;overflow:auto;box-shadow:0 4px 14px rgba(0,0,0,0.4);pointer-events:auto;white-space:pre-wrap;word-break:break-word";
                            let t = document.createElement("div");
                            t.style.cssText = "display:flex;gap:6px;align-items:center;margin-bottom:6px;color:#ffd;font-weight:700";
                            let r = document.createElement("div");
                            r.textContent = "\uD83C\uDFB5 AUDIO DEBUG", r.style.flex = "1";
                            let a = document.createElement("button");
                            a.textContent = "COPY", a.style.cssText = "background:#00ff7f;color:#000;border:0;border-radius:6px;padding:4px 10px;font-weight:700;font-size:11px";
                            let s = document.createElement("button");
                            s.textContent = "CLEAR", s.style.cssText = "background:#ff7070;color:#000;border:0;border-radius:6px;padding:4px 10px;font-weight:700;font-size:11px";
                            let i = document.createElement("button");
                            i.textContent = "HIDE", i.style.cssText = "background:#888;color:#fff;border:0;border-radius:6px;padding:4px 10px;font-weight:700;font-size:11px", t.appendChild(r), t.appendChild(a), t.appendChild(s), t.appendChild(i);
                            let o = document.createElement("div");
                            n.appendChild(t), n.appendChild(o), document.body.appendChild(n);
                            let l = [],
                                c = () => {
                                    o.textContent = l.slice(-200).join("\n"), o.scrollTop = o.scrollHeight
                                },
                                d = "undefined" != typeof navigator ? navigator.userAgent : "?";
                            return l.push("[boot] ".concat(new Date().toISOString())), l.push("[ua]   ".concat(d)), c(), a.onclick = async () => {
                                let e = l.join("\n");
                                try {
                                    await navigator.clipboard.writeText(e), a.textContent = "COPIED ✓", setTimeout(() => a.textContent = "COPY", 1500)
                                } catch (t) {
                                    let n = document.createElement("textarea");
                                    n.value = e, document.body.appendChild(n), n.select();
                                    try {
                                        document.execCommand("copy"), a.textContent = "COPIED ✓"
                                    } catch (e) {
                                        a.textContent = "COPY FAILED"
                                    }
                                    n.remove(), setTimeout(() => a.textContent = "COPY", 1500)
                                }
                            }, s.onclick = () => {
                                l.length = 0, c()
                            }, i.onclick = () => {
                                n.style.display = "none"
                            }, {
                                log: e => {
                                    let n = new Date,
                                        t = String(n.getHours()).padStart(2, "0"),
                                        r = String(n.getMinutes()).padStart(2, "0"),
                                        a = String(n.getSeconds()).padStart(2, "0"),
                                        s = String(n.getMilliseconds()).padStart(3, "0");
                                    l.push("".concat(t, ":").concat(r, ":").concat(a, ".").concat(s, "  ").concat(e)), c()
                                },
                                destroy: () => {
                                    n.remove()
                                }
                            }
                        }()), s && i++, s),
                        r = n => null == e ? void 0 : e.log(n);
                    r("hook mounted — 400ms watchdog active");
                    let o = () => "undefined" == typeof document || "visible" === document.visibilityState && !document.hidden && ("function" != typeof document.hasFocus || !!document.hasFocus()),
                        l = () => "vis=".concat(document.visibilityState, " hidden=").concat(document.hidden, " focus=").concat("function" == typeof document.hasFocus ? document.hasFocus() : "?", " wasPlaying=").concat(t.current, " shouldPause=").concat((() => {
                            try {
                                return n.current.shouldPause()
                            } catch (e) {
                                return "err:".concat(e.message)
                            }
                        })()),
                        c = 0,
                        d = 0,
                        p = e => {
                            let s = Date.now(),
                                i = "poll" !== e || s - c > 2e3;
                            i && (r("⇣ PAUSE via ".concat(e, " — ").concat(l())), c = s);
                            let o = !1;
                            if (!t.current) try {
                                n.current.shouldPause() && (t.current = !0, n.current.pause(), o = !0)
                            } catch (e) {
                                r("  pause() threw: ".concat(e.message))
                            }
                            let d = a(!0);
                            i && r("  → calledPause=".concat(o, " dom=").concat(d.domEls, " howls=").concat(d.howls, " nodes=").concat(d.nodes).concat(d.nodeStates.length ? " " + d.nodeStates.join(" ") : ""))
                        },
                        u = e => {
                            o() ? (e => {
                                if (!o()) return;
                                let s = Date.now(),
                                    i = "poll" !== e || s - d > 2e3,
                                    l = a(!1),
                                    c = !1;
                                if (t.current) {
                                    t.current = !1;
                                    try {
                                        n.current.resume(), c = !0
                                    } catch (e) {
                                        r("  resume() threw: ".concat(e.message))
                                    }
                                }
                                i && (c || l.domEls > 0 || l.howls > 0) && (r("⇡ RESUME via ".concat(e, " — dom=").concat(l.domEls, " howls=").concat(l.howls, " nodes=").concat(l.nodes, " calledResume=").concat(c)), d = s)
                            })(e) : p(e)
                        },
                        m = () => {
                            r("event: visibilitychange — ".concat(l())), u("visibilitychange")
                        },
                        h = () => {
                            r("event: blur — ".concat(l())), p("blur")
                        },
                        g = () => {
                            r("event: focus — ".concat(l())), u("focus")
                        },
                        _ = () => {
                            r("event: pagehide — ".concat(l())), p("pagehide")
                        },
                        v = () => {
                            r("event: pageshow — ".concat(l())), u("pageshow")
                        },
                        y = () => {
                            r("event: freeze — ".concat(l())), p("freeze")
                        },
                        f = () => {
                            r("event: resume — ".concat(l())), u("resume")
                        };
                    if (document.addEventListener("visibilitychange", m), window.addEventListener("blur", h), window.addEventListener("focus", g), window.addEventListener("pagehide", _), window.addEventListener("pageshow", v), document.addEventListener("freeze", y), document.addEventListener("resume", f), "undefined" != typeof navigator && "mediaSession" in navigator) try {
                        navigator.mediaSession.setActionHandler("pause", () => {
                            r("event: mediaSession:pause"), p("mediaSession")
                        })
                    } catch (e) {}
                    let x = window.setInterval(() => u("poll"), 400);
                    return () => {
                        if (document.removeEventListener("visibilitychange", m), window.removeEventListener("blur", h), window.removeEventListener("focus", g), window.removeEventListener("pagehide", _), window.removeEventListener("pageshow", v), document.removeEventListener("freeze", y), document.removeEventListener("resume", f), "undefined" != typeof navigator && "mediaSession" in navigator) try {
                            navigator.mediaSession.setActionHandler("pause", null)
                        } catch (e) {}
                        window.clearInterval(x), s && --i <= 0 && (s.destroy(), s = null, i = 0)
                    }
                }, [])
            }
        },
        66475: () => {},
        67182: () => {},
        69863: () => {},
        72746: () => {},
        73160: () => {},
        73962: () => {},
        75215: () => {},
        77340: () => {},
        77753: () => {},
        78270: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => S
            });
            var r = t(95155);
            t(10599);
            var a = t(12115),
                s = t(19882),
                i = t(62994),
                o = t(62996),
                l = t(92691),
                c = t(47605),
                d = t(55580),
                p = t(79606),
                u = t(88661),
                m = t.n(u),
                h = t(71708);

            function g(e) {
                var n, t;
                let {
                    onOpen: i
                } = e, [o, l] = (0, a.useState)(!1), [c, d] = (0, a.useState)(!1), p = (0, s.d)(), u = (null == (n = p.coupleDetails) ? void 0 : n.groomFirstName) || "Aarav", g = (null == (t = p.coupleDetails) ? void 0 : t.brideFirstName) || "Mira";
                (0, a.useEffect)(() => {
                    let e = setTimeout(() => l(!0), 100);
                    return () => clearTimeout(e)
                }, []);
                let _ = (0, a.useCallback)(() => {
                    if (c) return;
                    d(!0);
                    let e = Date.now() + 700,
                        n = ["#C2185B", "#E91E63", "#D4A843", "#E8BF5A", "#FF6B9D"],
                        t = () => {
                            (0, h.default)({
                                particleCount: 3,
                                angle: 60,
                                spread: 55,
                                origin: {
                                    x: 0,
                                    y: .6
                                },
                                colors: n
                            }), (0, h.default)({
                                particleCount: 3,
                                angle: 120,
                                spread: 55,
                                origin: {
                                    x: 1,
                                    y: .6
                                },
                                colors: n
                            }), Date.now() < e && requestAnimationFrame(t)
                        };
                    t(), setTimeout(() => i(), 800)
                }, [c, i]);
                return (0, r.jsxs)("div", {
                    onClick: _,
                    className: "jsx-fe3bbee6acf59bdd " + "zc-env ".concat(c ? "zc-env--opening" : ""),
                    children: [(0, r.jsx)("div", {
                        "aria-hidden": "true",
                        className: "jsx-fe3bbee6acf59bdd zc-env__bg"
                    }), (0, r.jsx)("div", {
                        "aria-hidden": "true",
                        className: "jsx-fe3bbee6acf59bdd zc-env__bg-glow"
                    }), (0, r.jsxs)("div", {
                        className: "jsx-fe3bbee6acf59bdd zc-env__inner",
                        children: [(0, r.jsx)("p", {
                            className: "jsx-fe3bbee6acf59bdd " + "zc-env__label ".concat(o ? "zc-env--in" : ""),
                            children: "THE WEDDING OF"
                        }), (0, r.jsx)("button", {
                            type: "button",
                            onClick: _,
                            "aria-label": "Tap to open invitation",
                            className: "jsx-fe3bbee6acf59bdd " + "zc-env__btn ".concat(o ? "zc-env--in" : "", " ").concat(c ? "zc-env__btn--pressed" : ""),
                            children: (0, r.jsxs)("div", {
                                className: "jsx-fe3bbee6acf59bdd zc-env__svg-wrap",
                                children: [(0, r.jsxs)("svg", {
                                    viewBox: "0 0 200 140",
                                    "aria-hidden": "true",
                                    className: "jsx-fe3bbee6acf59bdd zc-env__svg",
                                    children: [(0, r.jsx)("rect", {
                                        x: "0",
                                        y: "20",
                                        width: "200",
                                        height: "120",
                                        rx: "4",
                                        fill: "#C4A265",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("rect", {
                                        x: "2",
                                        y: "22",
                                        width: "196",
                                        height: "116",
                                        rx: "3",
                                        fill: "#FFF8F0",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("rect", {
                                        x: "15",
                                        y: "0",
                                        width: "170",
                                        height: "80",
                                        rx: "3",
                                        fill: "#FFF",
                                        stroke: "#F5E6CA",
                                        strokeWidth: "1",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("line", {
                                        x1: "30",
                                        y1: "20",
                                        x2: "170",
                                        y2: "20",
                                        stroke: "#E8D5C4",
                                        strokeWidth: "1.5",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("line", {
                                        x1: "30",
                                        y1: "30",
                                        x2: "150",
                                        y2: "30",
                                        stroke: "#E8D5C4",
                                        strokeWidth: "1.5",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("line", {
                                        x1: "30",
                                        y1: "40",
                                        x2: "160",
                                        y2: "40",
                                        stroke: "#E8D5C4",
                                        strokeWidth: "1.5",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("polygon", {
                                        points: "0,140 100,60 200,140",
                                        fill: "#D4A843",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("polygon", {
                                        points: "2,138 100,62 198,138",
                                        fill: "#E8BF5A",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("polygon", {
                                        points: "0,20 70,75 0,140",
                                        fill: "#D4A843",
                                        opacity: "0.6",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("polygon", {
                                        points: "200,20 130,75 200,140",
                                        fill: "#D4A843",
                                        opacity: "0.6",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("circle", {
                                        cx: "100",
                                        cy: "115",
                                        r: "14",
                                        fill: "#C2185B",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    }), (0, r.jsx)("path", {
                                        d: "M100 110 C100 107, 94 107, 94 112 C94 117, 100 120, 100 120 C100 120, 106 117, 106 112 C106 107, 100 107, 100 110",
                                        fill: "#FFF",
                                        className: "jsx-fe3bbee6acf59bdd"
                                    })]
                                }), (0, r.jsx)("div", {
                                    className: "jsx-fe3bbee6acf59bdd zc-env__names",
                                    children: (0, r.jsxs)("p", {
                                        className: "jsx-fe3bbee6acf59bdd zc-env__names-text",
                                        children: [u, " & ", g]
                                    })
                                })]
                            })
                        }), (0, r.jsxs)("div", {
                            className: "jsx-fe3bbee6acf59bdd " + "zc-env__cta ".concat(o ? "zc-env--in" : ""),
                            children: [(0, r.jsx)("p", {
                                className: "jsx-fe3bbee6acf59bdd zc-env__cta-text",
                                children: "Tap to Open"
                            }), (0, r.jsx)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                "aria-hidden": "true",
                                className: "jsx-fe3bbee6acf59bdd zc-env__cta-arrow",
                                children: (0, r.jsx)("path", {
                                    d: "M10 4L10 16M10 16L5 11M10 16L15 11",
                                    stroke: "#C4A265",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    className: "jsx-fe3bbee6acf59bdd"
                                })
                            })]
                        })]
                    }), (0, r.jsx)(m(), {
                        id: "fe3bbee6acf59bdd",
                        children: '.zc-env.jsx-fe3bbee6acf59bdd{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;background:#fff8f0;cursor:pointer;overflow:hidden;transition:opacity 700ms cubic-bezier(.2,.8,.2,1),transform 700ms cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent}.zc-env--opening.jsx-fe3bbee6acf59bdd{opacity:0;transform:scale(1.1);pointer-events:none}.zc-env__bg.jsx-fe3bbee6acf59bdd{position:absolute;inset:0;pointer-events:none;background-image:url("/assets/zincy/watercolor-bg.png");background-size:cover;background-position:center;background-repeat:no-repeat}.zc-env__bg-glow.jsx-fe3bbee6acf59bdd{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50%52%,rgba(255,248,230,.35)0%,transparent 55%)}.zc-env__inner.jsx-fe3bbee6acf59bdd{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;padding:0 24px}.zc-env__label.jsx-fe3bbee6acf59bdd,.zc-env__btn.jsx-fe3bbee6acf59bdd,.zc-env__cta.jsx-fe3bbee6acf59bdd{opacity:0;transform:translatey(12px);transition:opacity 1e3ms cubic-bezier(.2,.8,.2,1),transform 1e3ms cubic-bezier(.2,.8,.2,1)}.zc-env--in.jsx-fe3bbee6acf59bdd{opacity:1!important;transform:translatey(0)!important}.zc-env__btn.zc-env--in.jsx-fe3bbee6acf59bdd{transform:translatey(0)}.zc-env__cta.zc-env--in.jsx-fe3bbee6acf59bdd{transition-delay:300ms}.zc-env__label.jsx-fe3bbee6acf59bdd{font-family:var(--zc-font-jakarta),system-ui,sans-serif;font-size:.72rem;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:#4e342e;margin:0 0 28px}.zc-env__btn.jsx-fe3bbee6acf59bdd{background:none;border:none;padding:0;cursor:pointer;position:relative;transition:opacity 700ms cubic-bezier(.2,.8,.2,1),transform 700ms cubic-bezier(.2,.8,.2,1)}.zc-env__btn--pressed.jsx-fe3bbee6acf59bdd{transform:scale(.95)translatey(0)}.zc-env__svg-wrap.jsx-fe3bbee6acf59bdd{position:relative;width:200px;height:140px}.zc-env__svg.jsx-fe3bbee6acf59bdd{width:100%;height:100%;filter:drop-shadow(0 14px 32px rgba(90,21,40,.22))drop-shadow(0 4px 8px rgba(90,21,40,.1))}.zc-env__names.jsx-fe3bbee6acf59bdd{position:absolute;top:30px;left:0;right:0;text-align:center;pointer-events:none}.zc-env__names-text.jsx-fe3bbee6acf59bdd{margin:0;font-family:var(--zc-font-great-vibes),"Great Vibes",cursive;color:#c2185b;font-size:1.5rem;line-height:1.1}.zc-env__cta.jsx-fe3bbee6acf59bdd{margin-top:40px;display:flex;flex-direction:column;align-items:center;gap:6px}.zc-env__cta-text.jsx-fe3bbee6acf59bdd{margin:0;font-family:var(--zc-font-jakarta),system-ui,sans-serif;font-size:.9rem;letter-spacing:.08em;color:#8d6e63}.zc-env__cta-arrow.jsx-fe3bbee6acf59bdd{animation:zc-env-bounce 1.8s ease-in-out infinite}.zc-env__cta-text.jsx-fe3bbee6acf59bdd{animation:zc-env-bounce 1.8s ease-in-out infinite}@keyframes zc-env-bounce{0%,100%{transform:translatey(0)}50%{transform:translatey(-4px)}}'
                    })]
                })
            }
            var _ = t(39957);

            function v(e) {
                var n, t, i, o, l;
                let {
                    guestName: d
                } = e, p = (0, a.useRef)(null), u = (0, s.d)(), h = (null == (n = u.coupleDetails) ? void 0 : n.groomFirstName) || "Aarav", g = (null == (t = u.coupleDetails) ? void 0 : t.brideFirstName) || "Mira", v = (null == (i = u.weddingDetails) ? void 0 : i.weddingDateDisplay) || (null == (o = u.weddingDetails) ? void 0 : o.weddingDate) || "November 21, 2026", y = (null == (l = u.weddingDetails) ? void 0 : l.venueCity) || "";
                return (0, _.L)(() => {
                    c.Ay.timeline({
                        defaults: {
                            ease: "power2.out"
                        }
                    }).fromTo(".zc-hero__label", {
                        y: 14,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .6
                    }).fromTo(".zc-hero__guest", {
                        y: 10,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.3").fromTo(".zc-hero__name-a", {
                        y: 26,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .85
                    }, "-=0.2").fromTo(".zc-hero__amp", {
                        scale: .7,
                        opacity: 0
                    }, {
                        scale: 1,
                        opacity: 1,
                        duration: .5
                    }, "-=0.55").fromTo(".zc-hero__name-b", {
                        y: 26,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .85
                    }, "-=0.5").fromTo(".zc-hero__rule", {
                        scaleX: .5,
                        opacity: 0
                    }, {
                        scaleX: 1,
                        opacity: 1,
                        duration: .5
                    }, "-=0.3").fromTo(".zc-hero__date", {
                        y: 10,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.2").fromTo(".zc-hero__city", {
                        y: 8,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .45
                    }, "-=0.3").fromTo(".zc-hero__scroll", {
                        y: 6,
                        opacity: 0
                    }, {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.1")
                }, {
                    scope: p
                }), (0, r.jsxs)("section", {
                    ref: p,
                    className: "jsx-e09217210be2bd29 zc-hero",
                    children: [(0, r.jsx)("div", {
                        "aria-hidden": "true",
                        className: "jsx-e09217210be2bd29 zc-hero__bg"
                    }), (0, r.jsxs)("div", {
                        className: "jsx-e09217210be2bd29 zc-hero__inner",
                        children: [d && (0, r.jsxs)("p", {
                            className: "jsx-e09217210be2bd29 zc-hero__guest",
                            children: ["Dear ", (0, r.jsx)("span", {
                                className: "jsx-e09217210be2bd29 zc-hero__guest-name",
                                children: d
                            })]
                        }), (0, r.jsx)("p", {
                            className: "jsx-e09217210be2bd29 zc-hero__label",
                            children: "together with their families"
                        }), (0, r.jsxs)("div", {
                            className: "jsx-e09217210be2bd29 zc-hero__names",
                            children: [(0, r.jsx)("h1", {
                                className: "jsx-e09217210be2bd29 zc-hero__name zc-hero__name-a",
                                children: h
                            }), (0, r.jsx)("span", {
                                "aria-hidden": "true",
                                className: "jsx-e09217210be2bd29 zc-hero__amp",
                                children: "&"
                            }), (0, r.jsx)("h1", {
                                className: "jsx-e09217210be2bd29 zc-hero__name zc-hero__name-b",
                                children: g
                            })]
                        }), (0, r.jsxs)("div", {
                            "aria-hidden": "true",
                            className: "jsx-e09217210be2bd29 zc-hero__rule",
                            children: [(0, r.jsx)("span", {
                                className: "jsx-e09217210be2bd29 zc-hero__rule-line"
                            }), (0, r.jsx)("span", {
                                className: "jsx-e09217210be2bd29 zc-hero__rule-dot"
                            }), (0, r.jsx)("span", {
                                className: "jsx-e09217210be2bd29 zc-hero__rule-line"
                            })]
                        }), (0, r.jsx)("p", {
                            className: "jsx-e09217210be2bd29 zc-hero__date",
                            children: v
                        }), y && (0, r.jsx)("p", {
                            className: "jsx-e09217210be2bd29 zc-hero__city",
                            children: y
                        }), (0, r.jsx)("div", {
                            "aria-hidden": "true",
                            className: "jsx-e09217210be2bd29 zc-hero__scroll",
                            children: (0, r.jsx)("svg", {
                                width: "18",
                                height: "20",
                                viewBox: "0 0 18 20",
                                fill: "none",
                                className: "jsx-e09217210be2bd29",
                                children: (0, r.jsx)("path", {
                                    d: "M9 3 V 15 M9 15 L 4 10 M9 15 L 14 10",
                                    stroke: "#C4A265",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    className: "jsx-e09217210be2bd29"
                                })
                            })
                        })]
                    }), (0, r.jsx)(m(), {
                        id: "e09217210be2bd29",
                        children: '.zc-hero.jsx-e09217210be2bd29{position:relative;width:100%;min-height:100vh;overflow:hidden;background:#fff8f0;isolation:isolate}.zc-hero__bg.jsx-e09217210be2bd29{position:absolute;inset:0;background-image:url("/assets/zincy/hero-bg.png");background-size:cover;background-position:center;background-repeat:no-repeat;z-index:0;pointer-events:none}.zc-hero__inner.jsx-e09217210be2bd29{position:relative;z-index:2;width:min(100% - 2rem,420px);margin:0 auto;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:120px 20px 80px;gap:14px}.zc-hero__guest.jsx-e09217210be2bd29{margin:0 0 4px;font-family:var(--zc-font-cormorant),serif;font-style:italic;font-size:1rem;color:#6d4a3a}.zc-hero__guest-name.jsx-e09217210be2bd29{color:#c2185b;font-weight:500}.zc-hero__label.jsx-e09217210be2bd29{margin:0;font-family:var(--zc-font-cormorant),serif;font-style:italic;font-size:1.02rem;letter-spacing:.02em;color:#6d4a3a}.zc-hero__names.jsx-e09217210be2bd29{display:flex;flex-direction:column;align-items:center;margin:6px 0 4px;gap:0}.zc-hero__name.jsx-e09217210be2bd29{margin:0;font-family:var(--zc-font-great-vibes),"Great Vibes",cursive;color:#c2185b;font-weight:400;font-size:clamp(4.2rem,19vw,6.8rem);line-height:.9;padding:4px 0;text-shadow:0 2px 12px rgba(194,24,91,.12)}.zc-hero__amp.jsx-e09217210be2bd29{color:#d4a843;font-family:var(--zc-font-great-vibes),cursive;font-size:clamp(2rem,8vw,2.8rem);line-height:1;margin:-8px 0;text-shadow:0 2px 10px rgba(212,168,67,.28)}.zc-hero__rule.jsx-e09217210be2bd29{display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0 2px;opacity:1}.zc-hero__rule-line.jsx-e09217210be2bd29{width:44px;height:1px;background:linear-gradient(90deg,transparent,rgba(196,162,101,.7),transparent)}.zc-hero__rule-dot.jsx-e09217210be2bd29{width:6px;height:6px;border-radius:50%;background:#c4a265;box-shadow:0 0 0 2px rgba(196,162,101,.16)}.zc-hero__date.jsx-e09217210be2bd29{margin:8px 0 0;font-family:var(--zc-font-jakarta),system-ui,sans-serif;font-size:.82rem;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:#4e342e}.zc-hero__city.jsx-e09217210be2bd29{margin:6px 0 0;font-family:var(--zc-font-cormorant),serif;font-style:italic;font-size:1rem;color:#6d4a3a}.zc-hero__scroll.jsx-e09217210be2bd29{margin-top:32px;opacity:.75;animation:zc-hero-bounce 2s ease-in-out infinite}@keyframes zc-hero-bounce{0%,100%{transform:translatey(0)}50%{transform:translatey(4px)}}'
                    })]
                })
            }
            var y = t(43222),
                f = t.n(y),
                x = t(95176),
                b = t.n(x),
                j = t(92467),
                w = t.n(j),
                N = t(9646),
                k = t.n(N),
                C = t(80015),
                A = t.n(C);

            function S(e) {
                var n, t, u;
                let {
                    invitation: m,
                    guestName: h,
                    embed: _ = !1,
                    demo: y = !1
                } = e, {
                    backgroundMusic: x
                } = m, j = (0, a.useRef)(null), N = (0, a.useRef)(null), [C, S] = (0, a.useState)(_), [T, L] = (0, a.useState)(!1), z = _ ? null : null != (u = null == x || null == (t = x.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? u : null, M = "".concat(f().variable, " ").concat(b().variable, " ").concat(w().variable, " ").concat(k().variable, " ").concat(A().variable);
                (0, a.useEffect)(() => {
                    if (!z || _) return;
                    let e = new Audio(z);
                    return e.loop = !0, e.volume = .5, e.onplay = () => L(!0), e.onpause = () => L(!1), N.current = e, () => {
                        e.pause(), e.src = "", N.current = null
                    }
                }, [z, _]);
                let D = (0, a.useCallback)(() => {
                    var e;
                    null == (e = N.current) || e.play().catch(() => {}), S(!0)
                }, []);
                return (0, o._)({
                    shouldPause: () => !!N.current && !N.current.paused,
                    pause: () => {
                        var e;
                        return null == (e = N.current) ? void 0 : e.pause()
                    },
                    resume: () => {
                        var e;
                        null == (e = N.current) || e.play().catch(() => {})
                    }
                }), (0, a.useEffect)(() => {
                    C || window.scrollTo({
                        top: 0,
                        behavior: "auto"
                    })
                }, [C]), (0, a.useEffect)(() => {
                    let e = new l.default({
                        duration: 1.18,
                        easing: e => 1 - Math.pow(1 - e, 3),
                        touchMultiplier: 1.24,
                        wheelMultiplier: .92
                    });
                    e.on("scroll", d.u.update);
                    let n = n => {
                        e.raf(1e3 * n)
                    };
                    c.Ay.ticker.add(n), c.Ay.ticker.lagSmoothing(0);
                    let t = () => {
                        requestAnimationFrame(() => d.u.refresh())
                    };
                    return t(), window.addEventListener("load", t), () => {
                        window.removeEventListener("load", t), c.Ay.ticker.remove(n), e.destroy()
                    }
                }, []), (0, r.jsx)(s.A, {
                    invitation: m,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: z,
                        children: (0, r.jsxs)("div", {
                            ref: j,
                            className: "zincy ".concat(M).concat(_ ? " zincy--embed" : ""),
                            children: [_ && (0, r.jsx)("style", {
                                children: "\n              html, body { scrollbar-width: none; -ms-overflow-style: none; overflow-x: hidden; }\n              html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n            "
                            }), !C && !_ && (0, r.jsx)(g, {
                                guestName: h,
                                onOpen: D
                            }), C && (0, r.jsx)(r.Fragment, {
                                children: (0, r.jsx)(v, {
                                    guestName: h
                                })
                            }), !_ && y && (0, r.jsx)(p.A, {
                                visible: C,
                                templateName: "Zincy",
                                price: "3,999"
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u)
        },
        79606: (e, n, t) => {
            "use strict";
            t.d(n, {
                A: () => a
            });
            var r = t(95155);

            function a(e) {
                let {
                    visible: n,
                    templateName: t,
                    price: a
                } = e, s = encodeURIComponent("Hi, I'm interested in the ".concat(t, " wedding invitation template (₹").concat(a, "). I'd like to order it.")), i = "https://wa.me/".concat("919553143929", "?text=").concat(s);
                return (0, r.jsxs)("a", {
                    href: i,
                    className: "demo-cta".concat(n ? " demo-cta--visible" : ""),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    role: "complementary",
                    "aria-label": "Order ".concat(t, " template for ₹").concat(a),
                    children: [(0, r.jsxs)("span", {
                        className: "demo-cta__price",
                        children: ["₹", a]
                    }), (0, r.jsx)("span", {
                        className: "demo-cta__divider"
                    }), (0, r.jsx)("span", {
                        className: "demo-cta__label",
                        children: "Order Now"
                    })]
                })
            }
            t(4791)
        },
        80738: () => {},
        88055: () => {},
        92597: () => {},
        98116: () => {},
        98267: (e, n, t) => {
            "use strict";

            function r(e, n) {
                if (!e || !e.includes("/livestream/coming-soon")) return e;
                let t = e.includes("?") ? "&" : "?";
                return "".concat(e).concat(t, "from=").concat(encodeURIComponent(n))
            }
            t.d(n, {
                e: () => r
            })
        },
        98420: (e, n, t) => {
            "use strict";
            t.d(n, {
                default: () => ep
            });
            var r = t(95155);
            t(51965);
            var a = t(12115),
                s = t(19882),
                i = t(62994),
                o = t(62996),
                l = t(92691),
                c = t(47605),
                d = t(55580),
                p = t(69877),
                u = t.n(p),
                m = t(73178),
                h = t.n(m),
                g = t(19199),
                _ = t.n(g),
                v = t(44290),
                y = t.n(v),
                f = t(39957);
            let x = {
                    "jash-narendrabhai-mehta-grishma-vasoya-reception": {
                        text: "Grand Glow"
                    }
                },
                b = {
                    "jash-narendrabhai-mehta-grishma-vasoya-reception": {
                        "With love and gratitude, we thank you for being part of our journey.": "With love, The Mehta & Vasoya Families"
                    },
                    "pulluri-santhosh-pulluri-soujanya-25th-anniversary-invitation": {
                        "Wedding Invitation": "Silver Jubilee Celebration",
                        "Open Invitation": "Open Invitation",
                        "Together with their families": "Celebrating 25 Years of Togetherness",
                        "Request the pleasure of your company": "Invite you to celebrate their parents’ Silver Jubilee",
                        "Two Souls, One Journey": "25 Years of Love & Togetherness",
                        Groom: "Husband",
                        Bride: "Wife",
                        "Save The Date": "Mark Your Calendar",
                        "Counting Down To Forever": "Counting Down to the Celebration",
                        "Captured Moments": "25 Years of Memories",
                        "Wedding Venue": "Celebration Venue",
                        "Wedding RSVP": "Anniversary Celebration RSVP",
                        "Your presence would mean the world to us. Please let us know if you can join our celebration.": "Your presence would mean the world to us. Please let us know if you can join our Silver Jubilee celebration.",
                        "With love and gratitude, we thank you for being part of our journey.": "With love and gratitude, we thank you for being part of our 25-year journey."
                    }
                },
                j = {
                    "pulluri-santhosh-pulluri-soujanya-25th-anniversary-invitation": {
                        label: "Their loving children",
                        names: ["Varshini", "Satwik"]
                    }
                },
                w = {
                    "surendra-anitha-wedding-invitation": {
                        heroOpening: {
                            text: "Lord, you are my God; I will exalt you; I will praise your name, for you have done wonderful things, planned long ago, faithful and sure.",
                            reference: "Isaiah 25:1"
                        },
                        coupleBlessing: {
                            text: "And God blessed them.",
                            reference: "Genesis 1:28"
                        }
                    }
                };

            function N(e, n) {
                var t, r;
                return null != (r = null == (t = b[e]) ? void 0 : t[n]) ? r : n
            }

            function k(e) {
                var n;
                return null != (n = j[e]) ? n : null
            }

            function C(e) {
                var n;
                return null != (n = w[e]) ? n : null
            }

            function A(e) {
                var n, t;
                return null != (t = null == (n = x[e]) ? void 0 : n.text) ? t : null
            }

            function S(e) {
                let {
                    groomName: n,
                    brideName: t,
                    brideFirst: i = !1,
                    onOpen: o
                } = e, {
                    slug: l
                } = (0, s.d)(), [d, p] = i ? [t, n] : [n, t], u = (0, a.useRef)(null);
                return (0, f.L)(() => {
                    c.Ay.set(".sol-entry__envelope", {
                        y: 60,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.set(".sol-entry__seal", {
                        scale: 0,
                        rotation: -180
                    }), c.Ay.set(".sol-entry__names-row", {
                        y: 30,
                        opacity: 0
                    }), c.Ay.set(".sol-entry__hint", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-entry__particle", {
                        scale: 0,
                        opacity: 0
                    });
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "power4.out"
                        },
                        delay: .3
                    });
                    e.to(".sol-entry__envelope", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.2,
                        ease: "elastic.out(1, 0.75)"
                    }), e.to(".sol-entry__seal", {
                        scale: 1,
                        rotation: 0,
                        duration: .8,
                        ease: "back.out(2)"
                    }, "-=0.5"), e.fromTo(".sol-entry__seal-ripple", {
                        scale: .5,
                        opacity: .8
                    }, {
                        scale: 2,
                        opacity: 0,
                        duration: .6,
                        ease: "power2.out"
                    }, "-=0.6"), e.to(".sol-entry__names-row", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }, "-=0.3"), e.to(".sol-entry__hint", {
                        y: 0,
                        opacity: 1,
                        duration: .6
                    }, "-=0.2"), e.to(".sol-entry__particle", {
                        scale: 1,
                        opacity: .6,
                        duration: .4,
                        stagger: {
                            each: .1,
                            from: "random"
                        }
                    }, "-=0.4"), c.Ay.to(".sol-entry__seal-glow", {
                        scale: 1.4,
                        opacity: 0,
                        duration: 2,
                        ease: "power1.out",
                        repeat: -1
                    }), c.Ay.to(".sol-entry__particle", {
                        y: "random(-20, 20)",
                        x: "random(-10, 10)",
                        duration: "random(3, 5)",
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: !0,
                        stagger: {
                            each: .2,
                            from: "random"
                        }
                    }), c.Ay.to(".sol-entry__envelope", {
                        y: -5,
                        duration: 2.5,
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: !0,
                        delay: 1.5
                    })
                }, {
                    scope: u
                }), (0, r.jsxs)("div", {
                    className: "sol-entry",
                    ref: u,
                    children: [(0, r.jsx)("div", {
                        className: "sol-entry__bg"
                    }), (0, r.jsx)("div", {
                        className: "sol-entry__pattern"
                    }), [...Array(8)].map((e, n) => (0, r.jsx)("span", {
                        className: "sol-entry__particle",
                        style: {
                            left: "".concat(15 + 10 * n, "%"),
                            top: "".concat(20 + n % 3 * 25, "%")
                        }
                    }, n)), (0, r.jsxs)("div", {
                        className: "sol-entry__envelope",
                        children: [(0, r.jsx)("div", {
                            className: "sol-entry__body",
                            children: (0, r.jsx)("div", {
                                className: "sol-entry__inner-pattern"
                            })
                        }), (0, r.jsx)("div", {
                            className: "sol-entry__flap",
                            children: (0, r.jsx)("div", {
                                className: "sol-entry__flap-inner"
                            })
                        }), (0, r.jsxs)("button", {
                            type: "button",
                            className: "sol-entry__seal",
                            onClick: () => {
                                let e = c.Ay.timeline({
                                    onComplete: o
                                });
                                c.Ay.killTweensOf(".sol-entry__envelope"), e.to(".sol-entry__seal-glow", {
                                    scale: 3,
                                    opacity: 0,
                                    duration: .3
                                }), e.to(".sol-entry__seal", {
                                    scale: 1.3,
                                    duration: .15,
                                    ease: "power2.in"
                                }, "-=0.3"), e.to(".sol-entry__seal", {
                                    scale: 0,
                                    rotation: 180,
                                    opacity: 0,
                                    duration: .4,
                                    ease: "power4.in"
                                }), e.to(".sol-entry__particle", {
                                    x: "random(-200, 200)",
                                    y: "random(-200, 200)",
                                    opacity: 0,
                                    scale: 0,
                                    duration: .6,
                                    stagger: .02,
                                    ease: "power2.out"
                                }, "-=0.3"), e.to(".sol-entry__flap", {
                                    rotateX: -180,
                                    duration: .8,
                                    ease: "power2.inOut"
                                }, "-=0.2"), e.to(".sol-entry__names-row", {
                                    y: -20,
                                    opacity: 0,
                                    duration: .4
                                }, "-=0.6"), e.to(".sol-entry__envelope", {
                                    y: -80,
                                    scale: 1.05,
                                    duration: .6,
                                    ease: "power2.out"
                                }, "-=0.3"), e.to(u.current, {
                                    opacity: 0,
                                    scale: 1.1,
                                    duration: .5,
                                    ease: "power2.in"
                                }, "-=0.1")
                            },
                            "aria-label": N(l, "Open Invitation"),
                            children: [(0, r.jsx)("span", {
                                className: "sol-entry__seal-ripple"
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-glow"
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-outer"
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-wax",
                                children: (0, r.jsx)("span", {
                                    className: "sol-entry__seal-emboss",
                                    children: (0, r.jsxs)("span", {
                                        className: "sol-entry__seal-monogram",
                                        children: [d.charAt(0), "&", p.charAt(0)]
                                    })
                                })
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-drip sol-entry__seal-drip--1"
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-drip sol-entry__seal-drip--2"
                            }), (0, r.jsx)("span", {
                                className: "sol-entry__seal-drip sol-entry__seal-drip--3"
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-entry__names-row",
                            children: [(0, r.jsx)("p", {
                                className: "sol-entry__label",
                                children: N(l, "Wedding Invitation")
                            }), (0, r.jsxs)("h2", {
                                className: "sol-entry__couple-names",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-entry__name",
                                    children: d
                                }), (0, r.jsx)("span", {
                                    className: "sol-entry__amp",
                                    children: "&"
                                }), (0, r.jsx)("span", {
                                    className: "sol-entry__name",
                                    children: p
                                })]
                            })]
                        })]
                    }), (0, r.jsxs)("p", {
                        className: "sol-entry__hint",
                        children: [(0, r.jsx)("span", {
                            className: "sol-entry__hint-icon",
                            children: "◈"
                        }), "Tap the seal to open"]
                    })]
                })
            }
            var T = t(15239),
                L = t(43711);
            let z = {
                "mayuresh-noopur-wedding-invitation": {
                    src: "/assets/signature-of-love/nm-monogram.png",
                    alt: "Noopur & Mayuresh monogram"
                },
                "vineeth-akanksha-wedding-invitation": {
                    src: "/assets/signature-of-love/vineeth-akanksha-monogram.png",
                    alt: "Vineeth & Akanksha monogram"
                }
            };

            function M(e) {
                var n;
                return e && null != (n = z[e]) ? n : null
            }
            let D = new Set(["kaushik-kavya-wedding-invitation", "mahender-anshika-wedding-invitation", "mahender-anshika-wedding-invitation-2"]);

            function E(e) {
                return !!e && D.has(e)
            }

            function P(e) {
                var n, t, i;
                let {
                    guestName: o
                } = e, l = (0, a.useRef)(null), [d, p] = (0, a.useState)(!1), u = (0, s.d)(), {
                    coupleDetails: m,
                    weddingDetails: h,
                    gallery: g
                } = u, _ = M(u.slug), v = E(u.slug), y = (null == m ? void 0 : m.groomFirstName) || "Vihaan", x = (null == m ? void 0 : m.brideFirstName) || "Ananya", b = "vyas-sonyali-reception-invitation" === u.slug, j = {
                    "suraj-sharada-wedding-invitation": "/assets/signature-of-love/suraj-sharada-hero.jpg",
                    "vineeth-akanksha-wedding-invitation": "/assets/signature-of-love/vineeth-akanksha-hero.jpg"
                }[u.slug] || (null == g || null == (t = g.galleryPhoto1) || null == (n = t.node) ? void 0 : n.sourceUrl) || "/assets/royal-premium/ext-couple-hero.jpg", w = (0, L.Sb)(null == h ? void 0 : h.weddingDate) || (null == h ? void 0 : h.weddingDateDisplay) || "A Beautiful Day";
                return (0, a.useEffect)(() => {
                    p(!0)
                }, []), (0, f.L)(() => {
                    if (!d) return;
                    c.Ay.set(".sol-hero__monogram", {
                        y: 20,
                        opacity: 0,
                        scale: .92
                    }), c.Ay.set(".sol-hero__blessing", {
                        y: 30,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__divider", {
                        scaleX: 0,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__name-groom", {
                        x: -60,
                        opacity: 0,
                        rotateY: 15
                    }), c.Ay.set(".sol-hero__name-bride", {
                        x: 60,
                        opacity: 0,
                        rotateY: -15
                    }), c.Ay.set(".sol-hero__amp", {
                        scale: 0,
                        opacity: 0,
                        rotate: -180
                    }), c.Ay.set(".sol-hero__scripture", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__hosted", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__hosted-names", {
                        y: 15,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-hero__tagline", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__event-label", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__date", {
                        y: 20,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.set(".sol-hero__guest", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__couple", {
                        y: 80,
                        opacity: 0,
                        scale: .85
                    }), c.Ay.set(".sol-hero__couple-corner", {
                        scale: 0,
                        opacity: 0
                    }), c.Ay.set(".sol-hero__scroll", {
                        y: 20,
                        opacity: 0
                    });
                    let e = c.Ay.timeline({
                        defaults: {
                            ease: "power4.out"
                        },
                        delay: .2
                    });
                    e.to(".sol-hero__monogram", {
                        y: 0,
                        opacity: .95,
                        scale: 1,
                        duration: 1,
                        ease: "power3.out"
                    }), e.to(".sol-hero__blessing", {
                        y: 0,
                        opacity: 1,
                        duration: .8
                    }, "-=0.5"), e.to(".sol-hero__scripture", {
                        y: 0,
                        opacity: 1,
                        duration: .9,
                        ease: "power3.out"
                    }, "-=0.8"), e.to(".sol-hero__divider", {
                        scaleX: 1,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }, "-=0.4"), e.to(".sol-hero__name-groom", {
                        x: 0,
                        opacity: 1,
                        rotateY: 0,
                        duration: 1,
                        ease: "power3.out"
                    }, "-=0.3"), e.to(".sol-hero__amp", {
                        scale: 1,
                        opacity: 1,
                        rotate: 0,
                        duration: .7,
                        ease: "back.out(2)"
                    }, "-=0.7"), e.to(".sol-hero__name-bride", {
                        x: 0,
                        opacity: 1,
                        rotateY: 0,
                        duration: 1,
                        ease: "power3.out"
                    }, "-=0.6"), e.to(".sol-hero__hosted", {
                        y: 0,
                        opacity: 1,
                        duration: .6
                    }, "-=0.3"), e.to(".sol-hero__hosted-names", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .7,
                        ease: "back.out(1.5)"
                    }, "-=0.3"), e.to(".sol-hero__tagline", {
                        y: 0,
                        opacity: 1,
                        duration: .7
                    }, "-=0.4"), e.to(".sol-hero__event-label", {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.3"), e.to(".sol-hero__date", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }, "-=0.3"), o && e.to(".sol-hero__guest", {
                        y: 0,
                        opacity: 1,
                        duration: .6
                    }, "-=0.2"), e.to(".sol-hero__couple", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.2,
                        ease: "power2.out"
                    }, "-=0.5"), e.to(".sol-hero__couple-corner", {
                        scale: 1,
                        opacity: 1,
                        duration: .4,
                        stagger: {
                            each: .1,
                            from: "edges"
                        },
                        ease: "power2.out"
                    }, "-=0.6"), e.to(".sol-hero__scroll", {
                        y: 0,
                        opacity: .5,
                        duration: .5
                    }, "-=0.2"), c.Ay.to(".sol-hero__content", {
                        y: -50,
                        ease: "none",
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1
                        }
                    }), c.Ay.to(".sol-hero__couple", {
                        y: -30,
                        ease: "none",
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1.5
                        }
                    }), c.Ay.to(".sol-hero__deco--1", {
                        y: -40,
                        x: 20,
                        ease: "none",
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 2
                        }
                    }), c.Ay.to(".sol-hero__deco--2", {
                        y: 30,
                        x: -15,
                        ease: "none",
                        scrollTrigger: {
                            trigger: l.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 2
                        }
                    })
                }, {
                    scope: l,
                    dependencies: [d, o]
                }), (0, r.jsxs)("section", {
                    className: "sol-hero sol-section",
                    ref: l,
                    children: [(0, r.jsx)("div", {
                        className: "sol-hero__deco sol-hero__deco--1"
                    }), (0, r.jsx)("div", {
                        className: "sol-hero__deco sol-hero__deco--2"
                    }), (0, r.jsxs)("div", {
                        className: "sol-hero__content",
                        children: ["vyas-sonyali-reception-invitation" === u.slug && (0, r.jsx)("div", {
                            style: {
                                display: "flex",
                                justifyContent: "center",
                                marginBottom: "1rem"
                            },
                            children: (0, r.jsx)(T.default, {
                                src: "/assets/signature-of-love/vyas-sonyali-logo.png",
                                alt: "Vyas & Sonyali",
                                width: 180,
                                height: 180,
                                priority: !0,
                                unoptimized: !0
                            })
                        }), _ && (0, r.jsx)(T.default, {
                            src: _.src,
                            alt: _.alt,
                            width: 300,
                            height: 300,
                            className: "sol-hero__monogram",
                            priority: !0,
                            unoptimized: !0
                        }), (null == (i = C(u.slug)) ? void 0 : i.heroOpening) ? (0, r.jsxs)("blockquote", {
                            className: "sol-hero__scripture",
                            children: [(0, r.jsxs)("p", {
                                className: "sol-hero__scripture-text sol-font-body",
                                children: ["“", C(u.slug).heroOpening.text, "”"]
                            }), (0, r.jsxs)("cite", {
                                className: "sol-hero__scripture-ref sol-font-label",
                                children: ["— ", C(u.slug).heroOpening.reference]
                            })]
                        }) : (0, r.jsx)("p", {
                            className: "sol-hero__blessing sol-font-label",
                            children: N(u.slug, "Together with their families")
                        }), (0, r.jsxs)("div", {
                            className: "sol-hero__divider sol-divider",
                            children: [(0, r.jsx)("span", {
                                className: "sol-divider__line"
                            }), (0, r.jsx)("span", {
                                className: "sol-divider__icon",
                                children: "❤"
                            }), (0, r.jsx)("span", {
                                className: "sol-divider__line"
                            })]
                        }), (0, r.jsx)("h1", {
                            className: "sol-hero__names sol-font-accent",
                            children: v ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("span", {
                                    className: "sol-hero__name-groom",
                                    children: x
                                }), (0, r.jsx)("span", {
                                    className: "sol-hero__amp",
                                    children: "&"
                                }), (0, r.jsx)("span", {
                                    className: "sol-hero__name-bride",
                                    children: y
                                })]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("span", {
                                    className: "sol-hero__name-groom",
                                    children: y
                                }), (0, r.jsx)("span", {
                                    className: "sol-hero__amp",
                                    children: "&"
                                }), (0, r.jsx)("span", {
                                    className: "sol-hero__name-bride",
                                    children: x
                                })]
                            })
                        }), k(u.slug) && (0, r.jsxs)("div", {
                            className: "sol-hero__hosted",
                            children: [(0, r.jsx)("p", {
                                className: "sol-hero__hosted-label sol-font-label",
                                children: k(u.slug).label
                            }), (0, r.jsx)("p", {
                                className: "sol-hero__hosted-names sol-font-accent",
                                children: k(u.slug).names.join(" & ")
                            })]
                        }), (0, r.jsx)("p", {
                            className: "sol-hero__tagline sol-font-display",
                            children: N(u.slug, "Request the pleasure of your company")
                        }), (0, r.jsxs)("div", {
                            className: "sol-hero__date-group",
                            children: [A(u.slug) && (0, r.jsx)("p", {
                                className: "sol-hero__event-label sol-font-label",
                                children: A(u.slug)
                            }), (0, r.jsxs)("div", {
                                className: "sol-hero__date sol-font-label",
                                children: [w, (null == h ? void 0 : h.weddingTime) && (0, r.jsxs)("span", {
                                    className: "sol-hero__time",
                                    children: [" ", "\xb7", " ", h.weddingTime]
                                })]
                            })]
                        }), o && (0, r.jsxs)("p", {
                            className: "sol-hero__guest sol-font-body",
                            children: ["Dear ", (0, r.jsx)("span", {
                                className: "sol-hero__guest-name",
                                children: o
                            }), ", your presence would mean the world to us"]
                        })]
                    }), !b && (0, r.jsx)("div", {
                        className: "sol-hero__couple",
                        children: (0, r.jsxs)("div", {
                            className: "sol-hero__couple-frame",
                            children: [(0, r.jsx)("div", {
                                className: "sol-hero__couple-border"
                            }), (0, r.jsx)(T.default, {
                                src: j,
                                alt: "".concat(y, " & ").concat(x),
                                width: 400,
                                height: 300,
                                className: "sol-hero__couple-img",
                                priority: !0,
                                unoptimized: !0
                            }), (0, r.jsx)("span", {
                                className: "sol-hero__couple-corner sol-hero__couple-corner--tl"
                            }), (0, r.jsx)("span", {
                                className: "sol-hero__couple-corner sol-hero__couple-corner--tr"
                            }), (0, r.jsx)("span", {
                                className: "sol-hero__couple-corner sol-hero__couple-corner--bl"
                            }), (0, r.jsx)("span", {
                                className: "sol-hero__couple-corner sol-hero__couple-corner--br"
                            })]
                        })
                    }), (0, r.jsxs)("div", {
                        className: "sol-hero__scroll",
                        children: [(0, r.jsx)("span", {
                            children: "Scroll"
                        }), (0, r.jsx)("div", {
                            className: "sol-hero__scroll-line"
                        })]
                    })]
                })
            }

            function W() {
                var e, n, t, i, o;
                let l = (0, a.useRef)(null),
                    d = (0, s.d)(),
                    {
                        coupleDetails: p
                    } = d,
                    u = E(d.slug),
                    m = null == p || null == (n = p.groomPhoto) || null == (e = n.node) ? void 0 : e.sourceUrl,
                    h = null == p || null == (i = p.bridePhoto) || null == (t = i.node) ? void 0 : t.sourceUrl,
                    g = (0, r.jsxs)("div", {
                        className: "sol-couple__person",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-couple__photo-frame",
                            children: [(0, r.jsx)("div", {
                                className: "sol-couple__photo-border"
                            }), m ? (0, r.jsx)(T.default, {
                                src: m,
                                alt: (null == p ? void 0 : p.groomFullName) || (null == p ? void 0 : p.groomFirstName) || N(d.slug, "Groom"),
                                width: 300,
                                height: 400,
                                className: "sol-couple__photo"
                            }) : (0, r.jsx)("div", {
                                className: "sol-couple__photo sol-couple__photo--placeholder"
                            })]
                        }), (0, r.jsx)("h3", {
                            className: "sol-couple__name sol-font-accent",
                            children: (null == p ? void 0 : p.groomFullName) || (null == p ? void 0 : p.groomFirstName) || N(d.slug, "Groom")
                        }), (0, r.jsxs)("p", {
                            className: "sol-couple__parents sol-font-body",
                            children: [(null == p ? void 0 : p.groomParentLabel) && (0, r.jsx)("span", {
                                children: p.groomParentLabel
                            }), (null == p ? void 0 : p.groomParents) && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("br", {}), p.groomParents]
                            })]
                        })]
                    }),
                    _ = (0, r.jsxs)("div", {
                        className: "sol-couple__person",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-couple__photo-frame",
                            children: [(0, r.jsx)("div", {
                                className: "sol-couple__photo-border"
                            }), h ? (0, r.jsx)(T.default, {
                                src: h,
                                alt: (null == p ? void 0 : p.brideFullName) || (null == p ? void 0 : p.brideFirstName) || N(d.slug, "Bride"),
                                width: 300,
                                height: 400,
                                className: "sol-couple__photo"
                            }) : (0, r.jsx)("div", {
                                className: "sol-couple__photo sol-couple__photo--placeholder"
                            })]
                        }), (0, r.jsx)("h3", {
                            className: "sol-couple__name sol-font-accent",
                            children: (null == p ? void 0 : p.brideFullName) || (null == p ? void 0 : p.brideFirstName) || N(d.slug, "Bride")
                        }), (0, r.jsxs)("p", {
                            className: "sol-couple__parents sol-font-body",
                            children: [(null == p ? void 0 : p.brideParentLabel) && (0, r.jsx)("span", {
                                children: p.brideParentLabel
                            }), (null == p ? void 0 : p.brideParents) && (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("br", {}), p.brideParents]
                            })]
                        })]
                    });
                return (0, f.L)(() => {
                    var e, n;
                    c.Ay.set(".sol-couple__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-couple__title", {
                        y: 30,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-couple__photo", {
                        clipPath: "inset(100% 0 0 0)"
                    }), c.Ay.set(".sol-couple__photo-frame", {
                        opacity: 0,
                        y: 30
                    }), c.Ay.set(".sol-couple__photo-border", {
                        scale: 1.05,
                        opacity: 0
                    }), c.Ay.set(".sol-couple__name", {
                        y: 40,
                        opacity: 0,
                        rotateX: 30
                    }), c.Ay.set(".sol-couple__parents", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-couple__divider", {
                        scaleY: 0,
                        opacity: 0
                    }), c.Ay.set(".sol-couple__divider-icon", {
                        scale: 0,
                        rotate: -180
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-couple__header",
                            start: "top 85%"
                        }
                    }).to(".sol-couple__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-couple__title", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .7,
                        ease: "back.out(1.5)"
                    }, "-=0.4");
                    let t = c.Ay.timeline({
                            scrollTrigger: {
                                trigger: ".sol-couple__grid",
                                start: "top 80%"
                            }
                        }),
                        r = null == (e = l.current) ? void 0 : e.querySelector(".sol-couple__person:first-child");
                    r && t.to(r.querySelector(".sol-couple__photo-frame"), {
                        opacity: 1,
                        y: 0,
                        duration: .7,
                        ease: "power3.out"
                    }).to(r.querySelector(".sol-couple__photo"), {
                        clipPath: "inset(0% 0 0 0)",
                        duration: .8,
                        ease: "power2.inOut"
                    }, "-=0.5").to(r.querySelector(".sol-couple__photo-border"), {
                        scale: 1,
                        opacity: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.4").to(r.querySelector(".sol-couple__name"), {
                        y: 0,
                        opacity: 1,
                        rotateX: 0,
                        duration: .7,
                        ease: "power3.out"
                    }, "-=0.4").to(r.querySelector(".sol-couple__parents"), {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.3"), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-couple__divider",
                            start: "top 80%"
                        }
                    }).to(".sol-couple__divider", {
                        scaleY: 1,
                        opacity: 1,
                        duration: .8,
                        ease: "power2.out"
                    }).to(".sol-couple__divider-icon", {
                        scale: 1,
                        rotate: 0,
                        duration: .6,
                        ease: "back.out(2)"
                    }, "-=0.4");
                    let a = c.Ay.timeline({
                            scrollTrigger: {
                                trigger: ".sol-couple__grid",
                                start: "top 75%"
                            }
                        }),
                        s = null == (n = l.current) ? void 0 : n.querySelector(".sol-couple__person:last-child");
                    s && a.to(s.querySelector(".sol-couple__photo-frame"), {
                        opacity: 1,
                        y: 0,
                        duration: .7,
                        ease: "power3.out"
                    }, "+=0.15").to(s.querySelector(".sol-couple__photo"), {
                        clipPath: "inset(0% 0 0 0)",
                        duration: .8,
                        ease: "power2.inOut"
                    }, "-=0.5").to(s.querySelector(".sol-couple__photo-border"), {
                        scale: 1,
                        opacity: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.4").to(s.querySelector(".sol-couple__name"), {
                        y: 0,
                        opacity: 1,
                        rotateX: 0,
                        duration: .7,
                        ease: "power3.out"
                    }, "-=0.4").to(s.querySelector(".sol-couple__parents"), {
                        y: 0,
                        opacity: 1,
                        duration: .5
                    }, "-=0.3")
                }, {
                    scope: l
                }), (0, r.jsx)("section", {
                    className: "sol-couple sol-section",
                    ref: l,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-couple__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "The Couple"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "❤"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (null == (o = C(d.slug)) ? void 0 : o.coupleBlessing) ? (0, r.jsxs)("blockquote", {
                                className: "sol-couple__scripture",
                                children: [(0, r.jsxs)("h2", {
                                    className: "sol-couple__title sol-font-display sol-couple__scripture-text",
                                    children: ["“", C(d.slug).coupleBlessing.text, "”"]
                                }), (0, r.jsxs)("cite", {
                                    className: "sol-couple__scripture-ref sol-font-label",
                                    children: ["— ", C(d.slug).coupleBlessing.reference]
                                })]
                            }) : (0, r.jsx)("h2", {
                                className: "sol-couple__title sol-font-display",
                                children: N(d.slug, "Two Souls, One Journey")
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-couple__grid",
                            children: [u ? _ : g, (0, r.jsxs)("div", {
                                className: "sol-couple__divider",
                                children: [(0, r.jsx)("div", {
                                    className: "sol-couple__divider-line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-couple__divider-icon sol-font-accent",
                                    children: "&"
                                }), (0, r.jsx)("div", {
                                    className: "sol-couple__divider-line"
                                })]
                            }), u ? g : _]
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            var R = t(54255);
            c.Ay.registerPlugin(d.u);
            let F = "/assets/signature-of-love/vyas-sonyali-story",
                I = [{
                    img: "".concat(F, "/paths.jpg"),
                    title: "Worlds Apart",
                    body: "Their paths crossed thousands of miles from home — in the USA, during their Master's."
                }, {
                    img: "".concat(F, "/phonecall.jpg"),
                    chip: "Maryland",
                    title: "It Began with a Phone Call",
                    body: "A best friend's call — and he got her number."
                }, {
                    img: "".concat(F, "/firstsight.jpg"),
                    title: "Love at First Sight",
                    body: "Determined to meet her, he travelled to Maryland. The moment they met, it was love at first sight."
                }, {
                    img: "".concat(F, "/vegas.jpg"),
                    title: "Where Adventure Began",
                    body: "Their first vacation together — Las Vegas, where everything truly began."
                }, {
                    img: "".concat(F, "/atlanta.jpg"),
                    title: "New Places, New Chapters",
                    body: "He moved to Atlanta for work, and soon she joined — finding a job of her own."
                }, {
                    img: "".concat(F, "/puppies.jpg"),
                    chip: "2019",
                    title: "A Year Full of Love"
                }, {
                    img: "".concat(F, "/pandemic.jpg"),
                    chip: "2020",
                    title: "Then Came the Storm",
                    body: "The pandemic changed everything."
                }, {
                    img: "".concat(F, "/apart.jpg"),
                    chip: "2021",
                    title: "Six Months Apart",
                    body: "Life tested them, and the distance grew."
                }, {
                    img: "".concat(F, "/back.jpg"),
                    title: "Love Found Its Way Back",
                    body: "Because true love always does."
                }, {
                    img: "".concat(F, "/dreams.jpg"),
                    title: "Building Dreams Together"
                }, {
                    img: "".concat(F, "/sidebyside.jpg"),
                    title: "Side by Side. Always.",
                    body: "Stronger, wiser, and more committed than ever."
                }];

            function G() {
                let e = (0, a.useRef)(null);
                return (0, f.L)(() => {
                    c.Ay.from(".sol-story__intro-card", {
                        scrollTrigger: {
                            trigger: ".sol-story__intro",
                            start: "top 80%"
                        },
                        y: 40,
                        opacity: 0,
                        duration: .9,
                        stagger: .2,
                        ease: "power3.out"
                    }), c.Ay.utils.toArray(".sol-story__item").forEach(e => {
                        let n = e.classList.contains("sol-story__item--left");
                        c.Ay.from(e.querySelector(".sol-story__card"), {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 82%"
                            },
                            x: n ? -50 : 50,
                            opacity: 0,
                            duration: .85,
                            ease: "power3.out"
                        }), c.Ay.from(e.querySelector(".sol-story__dot"), {
                            scrollTrigger: {
                                trigger: e,
                                start: "top 82%"
                            },
                            scale: 0,
                            opacity: 0,
                            duration: .6,
                            ease: "back.out(2.2)"
                        })
                    }), c.Ay.fromTo(".sol-story__progress", {
                        scaleY: 0
                    }, {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".sol-story__timeline",
                            start: "top 60%",
                            end: "bottom 70%",
                            scrub: .6
                        }
                    }), c.Ay.from(".sol-story__finale > *", {
                        scrollTrigger: {
                            trigger: ".sol-story__finale",
                            start: "top 82%"
                        },
                        y: 30,
                        opacity: 0,
                        duration: .8,
                        stagger: .15,
                        ease: "power3.out"
                    })
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "sol-story sol-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-story__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "Our Journey"
                            }), (0, r.jsx)("h2", {
                                className: "sol-story__title sol-font-accent",
                                children: "Our Story"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "❤"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("p", {
                                className: "sol-story__subtitle sol-font-body",
                                children: "Two hearts. Two faiths. One beautiful journey."
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-story__intro",
                            children: [(0, r.jsxs)("figure", {
                                className: "sol-story__intro-card",
                                children: [(0, r.jsx)("div", {
                                    className: "sol-story__intro-frame",
                                    children: (0, r.jsx)(T.default, {
                                        src: "".concat(F, "/groom.jpg"),
                                        alt: "The groom",
                                        width: 300,
                                        height: 241,
                                        className: "sol-story__intro-img"
                                    })
                                }), (0, r.jsx)("figcaption", {
                                    className: "sol-story__intro-cap sol-font-body",
                                    children: (0, r.jsx)("span", {
                                        className: "sol-story__intro-role sol-font-label",
                                        children: "He"
                                    })
                                })]
                            }), (0, r.jsx)("span", {
                                className: "sol-story__intro-amp sol-font-accent",
                                children: "&"
                            }), (0, r.jsxs)("figure", {
                                className: "sol-story__intro-card",
                                children: [(0, r.jsx)("div", {
                                    className: "sol-story__intro-frame",
                                    children: (0, r.jsx)(T.default, {
                                        src: "".concat(F, "/bride.jpg"),
                                        alt: "The bride",
                                        width: 300,
                                        height: 241,
                                        className: "sol-story__intro-img"
                                    })
                                }), (0, r.jsx)("figcaption", {
                                    className: "sol-story__intro-cap sol-font-body",
                                    children: (0, r.jsx)("span", {
                                        className: "sol-story__intro-role sol-font-label",
                                        children: "She"
                                    })
                                })]
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-story__timeline",
                            children: [(0, r.jsx)("div", {
                                className: "sol-story__line",
                                children: (0, r.jsx)("div", {
                                    className: "sol-story__progress"
                                })
                            }), I.map((e, n) => (0, r.jsxs)("div", {
                                className: "sol-story__item sol-story__item--".concat(n % 2 == 0 ? "left" : "right"),
                                children: [(0, r.jsx)("span", {
                                    className: "sol-story__dot"
                                }), (0, r.jsxs)("article", {
                                    className: "sol-story__card",
                                    children: [e.img ? (0, r.jsx)("div", {
                                        className: "sol-story__media".concat(e.wide ? " sol-story__media--wide" : ""),
                                        children: (0, r.jsx)(T.default, {
                                            src: e.img,
                                            alt: e.title,
                                            width: e.wide ? 940 : 540,
                                            height: e.wide ? 260 : 405,
                                            className: "sol-story__img",
                                            sizes: "(max-width: 760px) 90vw, 420px"
                                        })
                                    }) : (0, r.jsx)("div", {
                                        className: "sol-story__icon",
                                        children: (0, r.jsx)(R.A, {
                                            size: 26,
                                            strokeWidth: 1.5
                                        })
                                    }), (0, r.jsxs)("div", {
                                        className: "sol-story__text",
                                        children: [e.chip && (0, r.jsx)("span", {
                                            className: "sol-story__chip sol-font-label",
                                            children: e.chip
                                        }), (0, r.jsx)("h3", {
                                            className: "sol-story__card-title sol-font-display",
                                            children: e.title
                                        }), e.body && (0, r.jsx)("p", {
                                            className: "sol-story__card-body sol-font-body",
                                            children: e.body
                                        })]
                                    })]
                                })]
                            }, e.title))]
                        }), (0, r.jsxs)("div", {
                            className: "sol-story__finale",
                            children: [(0, r.jsx)("div", {
                                className: "sol-story__polaroids",
                                children: (0, r.jsx)(T.default, {
                                    src: "".concat(F, "/polaroids.jpg"),
                                    alt: "Memories together",
                                    width: 760,
                                    height: 386,
                                    className: "sol-story__polaroids-img"
                                })
                            }), (0, r.jsx)("p", {
                                className: "sol-story__finale-text sol-font-body",
                                children: "Nine years of love, friendship, growth and challenges and countless memories. Today, they celebrate not just where they started, but everything they have overcome together."
                            }), (0, r.jsx)("p", {
                                className: "sol-story__finale-script sol-font-accent",
                                children: "Join us as we celebrate our happily ever after."
                            })]
                        })]
                    })
                })
            }

            function B() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    {
                        events: t
                    } = n,
                    i = A(n.slug),
                    o = t ? [{
                        enabled: t.event1Enabled,
                        name: t.event1Name,
                        date: t.event1Date,
                        time: t.event1Time,
                        venue: t.event1Venue,
                        mapLink: t.event1MapLink,
                        type: t.event1Type,
                        dressCode: t.event1DressCode || !1,
                        dressCodeText: t.event1DressCodeText || ""
                    }, {
                        enabled: t.event2Enabled,
                        name: t.event2Name,
                        date: t.event2Date,
                        time: t.event2Time,
                        venue: t.event2Venue,
                        mapLink: t.event2MapLink,
                        type: t.event2Type,
                        dressCode: t.event2DressCode || !1,
                        dressCodeText: t.event2DressCodeText || ""
                    }, {
                        enabled: t.event3Enabled,
                        name: t.event3Name,
                        date: t.event3Date,
                        time: t.event3Time,
                        venue: t.event3Venue,
                        mapLink: t.event3MapLink,
                        type: t.event3Type,
                        dressCode: t.event3DressCode || !1,
                        dressCodeText: t.event3DressCodeText || ""
                    }, {
                        enabled: t.event4Enabled,
                        name: t.event4Name,
                        date: t.event4Date,
                        time: t.event4Time,
                        venue: t.event4Venue,
                        mapLink: t.event4MapLink,
                        type: t.event4Type,
                        dressCode: t.event4DressCode || !1,
                        dressCodeText: t.event4DressCodeText || ""
                    }, {
                        enabled: t.event5Enabled,
                        name: t.event5Name,
                        date: t.event5Date,
                        time: t.event5Time,
                        venue: t.event5Venue,
                        mapLink: t.event5MapLink,
                        type: t.event5Type,
                        dressCode: t.event5DressCode || !1,
                        dressCodeText: t.event5DressCodeText || ""
                    }, {
                        enabled: t.event6Enabled,
                        name: t.event6Name,
                        date: t.event6Date,
                        time: t.event6Time,
                        venue: t.event6Venue,
                        mapLink: t.event6MapLink,
                        type: t.event6Type,
                        dressCode: t.event6DressCode || !1,
                        dressCodeText: t.event6DressCodeText || ""
                    }, {
                        enabled: t.event7Enabled,
                        name: t.event7Name,
                        date: t.event7Date,
                        time: t.event7Time,
                        venue: t.event7Venue,
                        mapLink: t.event7MapLink,
                        type: t.event7Type,
                        dressCode: t.event7DressCode || !1,
                        dressCodeText: t.event7DressCodeText || ""
                    }, {
                        enabled: t.event8Enabled,
                        name: t.event8Name,
                        date: t.event8Date,
                        time: t.event8Time,
                        venue: t.event8Venue,
                        mapLink: t.event8MapLink,
                        type: t.event8Type,
                        dressCode: t.event8DressCode || !1,
                        dressCodeText: t.event8DressCodeText || ""
                    }, {
                        enabled: t.event9Enabled,
                        name: t.event9Name,
                        date: t.event9Date,
                        time: t.event9Time,
                        venue: t.event9Venue,
                        mapLink: t.event9MapLink,
                        type: t.event9Type,
                        dressCode: t.event9DressCode || !1,
                        dressCodeText: t.event9DressCodeText || ""
                    }, {
                        enabled: t.event10Enabled,
                        name: t.event10Name,
                        date: t.event10Date,
                        time: t.event10Time,
                        venue: t.event10Venue,
                        mapLink: t.event10MapLink,
                        type: t.event10Type,
                        dressCode: t.event10DressCode || !1,
                        dressCodeText: t.event10DressCodeText || ""
                    }].filter(e => e.enabled && e.name && e.name.trim().length > 0) : [];
                return ((0, f.L)(() => {
                    c.Ay.set(".sol-events__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-events__title", {
                        y: 30,
                        opacity: 0
                    }), c.Ay.set(".sol-event-card", {
                        y: 80,
                        opacity: 0,
                        rotateX: 15,
                        transformPerspective: 1e3,
                        transformOrigin: "center top"
                    }), c.Ay.set(".sol-event-card__icon", {
                        scale: 0,
                        rotate: -180
                    }), c.Ay.set(".sol-event-card__name", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-event-card__date", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".sol-event-card__venue", {
                        y: 10,
                        opacity: 0
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-events__header",
                            start: "top 85%"
                        }
                    }).to(".sol-events__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-events__title", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }, "-=0.4");
                    let e = c.Ay.utils.toArray(".sol-event-card");
                    e.forEach((e, n) => {
                        c.Ay.timeline({
                            scrollTrigger: {
                                trigger: e,
                                start: "top 85%"
                            }
                        }).to(e, {
                            y: 0,
                            opacity: 1,
                            rotateX: 0,
                            duration: .9,
                            ease: "power3.out",
                            delay: .12 * n
                        }).to(e.querySelector(".sol-event-card__icon"), {
                            scale: 1,
                            rotate: 0,
                            duration: .6,
                            ease: "back.out(2)"
                        }, "-=0.5").to(e.querySelector(".sol-event-card__name"), {
                            y: 0,
                            opacity: 1,
                            duration: .5,
                            ease: "power2.out"
                        }, "-=0.4").to(e.querySelector(".sol-event-card__date"), {
                            y: 0,
                            opacity: 1,
                            duration: .4
                        }, "-=0.3").to(e.querySelector(".sol-event-card__venue"), {
                            y: 0,
                            opacity: 1,
                            duration: .4
                        }, "-=0.2")
                    }), e.forEach(e => {
                        e.addEventListener("mouseenter", () => {
                            c.Ay.to(e, {
                                y: -8,
                                scale: 1.02,
                                boxShadow: "0 20px 40px rgba(107, 28, 35, 0.15)",
                                duration: .3,
                                ease: "power2.out"
                            }), c.Ay.to(e.querySelector(".sol-event-card__icon"), {
                                scale: 1.1,
                                rotate: 10,
                                duration: .3
                            })
                        }), e.addEventListener("mouseleave", () => {
                            c.Ay.to(e, {
                                y: 0,
                                scale: 1,
                                boxShadow: "none",
                                duration: .3,
                                ease: "power2.out"
                            }), c.Ay.to(e.querySelector(".sol-event-card__icon"), {
                                scale: 1,
                                rotate: 0,
                                duration: .3
                            })
                        })
                    })
                }, {
                    scope: e
                }), 0 === o.length) ? null : (0, r.jsx)("section", {
                    className: "sol-events sol-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-events__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "The Celebrations"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "✦"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-events__title sol-font-display",
                                children: "Join Us in Our Joy"
                            })]
                        }), (0, r.jsx)("div", {
                            className: "sol-events__grid",
                            children: o.map((e, n) => {
                                var t;
                                let a = (null == (t = e.type) ? void 0 : t[0]) || function(e) {
                                    let n = e.toLowerCase();
                                    return n.includes("haldi") || n.includes("pithi") || n.includes("ubtan") ? "haldi" : n.includes("mehendi") || n.includes("mehndi") || n.includes("henna") ? "mehndi" : n.includes("sangeet") || n.includes("sangeeth") || n.includes("music") || n.includes("dance") ? "sangeet" : n.includes("wedding") || n.includes("ceremony") || n.includes("muhurtham") || n.includes("vivah") || n.includes("phera") || n.includes("vivaham") ? "wedding" : n.includes("reception") || n.includes("party") || n.includes("celebration") ? "reception" : n.includes("engagement") || n.includes("ring") || n.includes("nischitartham") || n.includes("nischayam") ? "engagement" : n.includes("pellikuthuru") || n.includes("bridal") || n.includes("bride") ? "pellikuthuru" : n.includes("tilak") || n.includes("sagan") || n.includes("roka") ? "tilak" : n.includes("baraat") || n.includes("groom") || n.includes("welcome") ? "baraat" : "other"
                                }(e.name || "");
                                return (0, r.jsxs)("div", {
                                    className: "sol-event-card",
                                    "data-event-type": a,
                                    children: [(0, r.jsx)(V, {
                                        eventType: a
                                    }), i && (0, r.jsx)("p", {
                                        className: "sol-event-card__label sol-font-label",
                                        children: i
                                    }), (0, r.jsx)("h3", {
                                        className: "sol-event-card__name sol-font-display",
                                        children: e.name
                                    }), (0, r.jsxs)("p", {
                                        className: "sol-event-card__date sol-font-body",
                                        children: [e.date, e.time && " | ".concat(e.time)]
                                    }), e.venue && (0, r.jsx)("p", {
                                        className: "sol-event-card__venue sol-font-body",
                                        children: e.venue
                                    }), e.dressCode && e.dressCodeText && (0, r.jsxs)("p", {
                                        className: "sol-event-card__dress-code sol-font-label",
                                        children: [(0, r.jsx)("span", {
                                            className: "sol-event-card__dress-code-label",
                                            children: "Dress Code"
                                        }), (0, r.jsx)("span", {
                                            className: "sol-event-card__dress-code-value",
                                            children: e.dressCodeText
                                        })]
                                    }), e.mapLink && (0, r.jsxs)("a", {
                                        href: e.mapLink,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "sol-event-card__directions",
                                        children: [(0, r.jsx)("svg", {
                                            viewBox: "0 0 20 20",
                                            fill: "currentColor",
                                            className: "sol-event-card__directions-icon",
                                            children: (0, r.jsx)("path", {
                                                fillRule: "evenodd",
                                                d: "M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z",
                                                clipRule: "evenodd"
                                            })
                                        }), "Get Directions"]
                                    })]
                                }, n)
                            })
                        })]
                    })
                })
            }

            function V(e) {
                let {
                    eventType: n
                } = e, t = n.toLowerCase();
                return "haldi" === t || "pithi" === t || "ubtan" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M17 28 C17 28 15 32 15 36 C15 40 18 42 24 42 C30 42 33 40 33 36 C33 32 31 28 31 28 Z"
                    }), (0, r.jsx)("path", {
                        d: "M17 28 L31 28"
                    }), (0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "24",
                        rx: "5",
                        ry: "4"
                    }), (0, r.jsx)("path", {
                        d: "M19 24 C16 20 14 16 16 12 C18 14 20 18 22 22"
                    }), (0, r.jsx)("path", {
                        d: "M29 24 C32 20 34 16 32 12 C30 14 28 18 26 22"
                    }), (0, r.jsx)("path", {
                        d: "M24 20 L24 14"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "10",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "20",
                        cy: "36",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "28",
                        cy: "36",
                        r: "1",
                        fill: "currentColor"
                    })]
                }) : "mehndi" === t || "mehendi" === t || "henna" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M20 42 L20 30 Q20 26 24 24 Q28 26 28 30 L28 42"
                    }), (0, r.jsx)("path", {
                        d: "M16 22 L16 14 Q16 12 18 12 Q20 12 20 14 L20 24"
                    }), (0, r.jsx)("path", {
                        d: "M22 20 L22 10 Q22 8 24 8 Q26 8 26 10 L26 20"
                    }), (0, r.jsx)("path", {
                        d: "M28 22 L28 12 Q28 10 30 10 Q32 10 32 12 L32 24"
                    }), (0, r.jsx)("path", {
                        d: "M14 26 Q10 24 12 20 Q14 18 16 22"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "28",
                        r: "2"
                    }), (0, r.jsx)("path", {
                        d: "M22 32 L26 32"
                    }), (0, r.jsx)("path", {
                        d: "M21 35 L27 35"
                    }), (0, r.jsx)("circle", {
                        cx: "18",
                        cy: "18",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "14",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "30",
                        cy: "16",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("path", {
                        d: "M22 38 C23 37 25 37 26 38"
                    })]
                }) : "sangeet" === t || "sangeeth" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "12",
                        rx: "10",
                        ry: "4"
                    }), (0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "36",
                        rx: "10",
                        ry: "4"
                    }), (0, r.jsx)("path", {
                        d: "M14 12 L14 36"
                    }), (0, r.jsx)("path", {
                        d: "M34 12 L34 36"
                    }), (0, r.jsx)("path", {
                        d: "M16 14 L16 34"
                    }), (0, r.jsx)("path", {
                        d: "M20 14 L20 34"
                    }), (0, r.jsx)("path", {
                        d: "M28 14 L28 34"
                    }), (0, r.jsx)("path", {
                        d: "M32 14 L32 34"
                    }), (0, r.jsx)("path", {
                        d: "M14 20 L34 28",
                        strokeWidth: "0.8"
                    }), (0, r.jsx)("path", {
                        d: "M14 28 L34 20",
                        strokeWidth: "0.8"
                    }), (0, r.jsx)("circle", {
                        cx: "40",
                        cy: "10",
                        r: "2",
                        fill: "currentColor"
                    }), (0, r.jsx)("path", {
                        d: "M42 10 L42 4"
                    }), (0, r.jsx)("path", {
                        d: "M42 4 L44 6"
                    }), (0, r.jsx)("circle", {
                        cx: "8",
                        cy: "16",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("path", {
                        d: "M9.5 16 L9.5 11"
                    })]
                }) : "wedding" === t || "muhurtham" === t || "vivah" === t || "vivaham" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M14 40 L34 40"
                    }), (0, r.jsx)("path", {
                        d: "M16 40 L18 36 L30 36 L32 40"
                    }), (0, r.jsx)("path", {
                        d: "M24 34 C24 34 20 28 20 24 C20 20 22 18 24 16 C26 18 28 20 28 24 C28 28 24 34 24 34 Z"
                    }), (0, r.jsx)("path", {
                        d: "M24 16 C24 16 22 12 24 8 C26 12 24 16 24 16"
                    }), (0, r.jsx)("path", {
                        d: "M20 24 C18 22 18 20 20 18"
                    }), (0, r.jsx)("path", {
                        d: "M28 24 C30 22 30 20 28 18"
                    }), (0, r.jsx)("path", {
                        d: "M8 18 Q24 6 40 18",
                        strokeDasharray: "2 2"
                    }), (0, r.jsx)("circle", {
                        cx: "14",
                        cy: "16",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "34",
                        cy: "16",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "10",
                        r: "1.5",
                        fill: "currentColor"
                    })]
                }) : "reception" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M8 42 L40 42"
                    }), (0, r.jsx)("path", {
                        d: "M10 42 L10 38 L38 38 L38 42"
                    }), (0, r.jsx)("circle", {
                        cx: "19",
                        cy: "20",
                        r: "4"
                    }), (0, r.jsx)("path", {
                        d: "M15 28 L15 36 L23 36 L23 28 Q19 26 15 28"
                    }), (0, r.jsx)("circle", {
                        cx: "29",
                        cy: "20",
                        r: "4"
                    }), (0, r.jsx)("path", {
                        d: "M25 28 L25 36 L33 36 L33 28 Q29 26 25 28"
                    }), (0, r.jsx)("path", {
                        d: "M20 24 Q24 20 28 24"
                    }), (0, r.jsx)("path", {
                        d: "M10 14 Q24 4 38 14"
                    }), (0, r.jsx)("path", {
                        d: "M6 10 L8 14 L10 10"
                    }), (0, r.jsx)("path", {
                        d: "M38 10 L40 14 L42 10"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "8",
                        r: "1.5",
                        fill: "currentColor"
                    })]
                }) : "engagement" === t || "nischitartham" === t || "nischayam" === t || "ring" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("circle", {
                        cx: "18",
                        cy: "26",
                        r: "8"
                    }), (0, r.jsx)("circle", {
                        cx: "30",
                        cy: "26",
                        r: "8"
                    }), (0, r.jsx)("path", {
                        d: "M18 18 L14 14 L18 10 L22 14 Z"
                    }), (0, r.jsx)("path", {
                        d: "M24 8 L26 4 L28 8",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "27",
                        cy: "2",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("ellipse", {
                        cx: "12",
                        cy: "38",
                        rx: "1.5",
                        ry: "3",
                        transform: "rotate(-20 12 38)",
                        fill: "currentColor"
                    }), (0, r.jsx)("ellipse", {
                        cx: "36",
                        cy: "38",
                        rx: "1.5",
                        ry: "3",
                        transform: "rotate(20 36 38)",
                        fill: "currentColor"
                    }), (0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "40",
                        rx: "1.5",
                        ry: "3",
                        fill: "currentColor"
                    })]
                }) : "pellikuthuru" === t || "bridal" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("circle", {
                        cx: "24",
                        cy: "14",
                        r: "6"
                    }), (0, r.jsx)("path", {
                        d: "M24 8 L24 4"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "3",
                        r: "2",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "16",
                        cy: "14",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "32",
                        cy: "14",
                        r: "1.5",
                        fill: "currentColor"
                    }), (0, r.jsx)("path", {
                        d: "M18 20 Q24 26 30 20"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "24",
                        r: "2",
                        fill: "currentColor"
                    }), (0, r.jsx)("path", {
                        d: "M16 22 Q14 30 16 40"
                    }), (0, r.jsx)("path", {
                        d: "M32 22 Q34 30 32 40"
                    }), (0, r.jsx)("path", {
                        d: "M16 40 Q24 36 32 40"
                    }), (0, r.jsx)("path", {
                        d: "M18 28 L30 28",
                        strokeDasharray: "2 1"
                    }), (0, r.jsx)("path", {
                        d: "M17 32 L31 32",
                        strokeDasharray: "2 1"
                    })]
                }) : "tilak" === t || "sagan" === t || "roka" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "32",
                        rx: "16",
                        ry: "6"
                    }), (0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "30",
                        rx: "16",
                        ry: "6"
                    }), (0, r.jsx)("circle", {
                        cx: "16",
                        cy: "28",
                        r: "4"
                    }), (0, r.jsx)("circle", {
                        cx: "16",
                        cy: "28",
                        r: "2",
                        fill: "currentColor"
                    }), (0, r.jsx)("ellipse", {
                        cx: "32",
                        cy: "28",
                        rx: "4",
                        ry: "3"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "24",
                        r: "3"
                    }), (0, r.jsx)("path", {
                        d: "M22 22 L22 23"
                    }), (0, r.jsx)("path", {
                        d: "M26 22 L26 23"
                    }), (0, r.jsx)("path", {
                        d: "M10 20 Q8 16 12 14"
                    }), (0, r.jsx)("path", {
                        d: "M38 20 Q40 16 36 14"
                    }), (0, r.jsx)("path", {
                        d: "M24 10 L22 6 L24 2 L26 6 Z",
                        fill: "currentColor"
                    })]
                }) : "baraat" === t || "groom" === t || "welcome" === t ? (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M12 38 L12 28 Q12 24 16 22 L24 22 Q28 24 28 28 L28 38"
                    }), (0, r.jsx)("path", {
                        d: "M16 38 L16 34"
                    }), (0, r.jsx)("path", {
                        d: "M24 38 L24 34"
                    }), (0, r.jsx)("path", {
                        d: "M28 22 Q32 20 34 16 Q32 14 30 16 L28 20"
                    }), (0, r.jsx)("circle", {
                        cx: "20",
                        cy: "14",
                        r: "4"
                    }), (0, r.jsx)("path", {
                        d: "M16 18 L16 22"
                    }), (0, r.jsx)("path", {
                        d: "M24 18 L24 22"
                    }), (0, r.jsx)("path", {
                        d: "M16 12 L24 12"
                    }), (0, r.jsx)("path", {
                        d: "M15 14 L14 18",
                        strokeDasharray: "1 1"
                    }), (0, r.jsx)("path", {
                        d: "M25 14 L26 18",
                        strokeDasharray: "1 1"
                    }), (0, r.jsx)("path", {
                        d: "M34 10 Q40 8 40 14"
                    }), (0, r.jsx)("path", {
                        d: "M40 14 L40 22"
                    }), (0, r.jsx)("circle", {
                        cx: "8",
                        cy: "12",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "44",
                        cy: "10",
                        r: "1",
                        fill: "currentColor"
                    })]
                }) : (0, r.jsxs)("svg", {
                    className: "sol-event-card__icon",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [(0, r.jsx)("path", {
                        d: "M14 36 Q24 42 34 36 L32 32 Q24 36 16 32 Z"
                    }), (0, r.jsx)("ellipse", {
                        cx: "24",
                        cy: "32",
                        rx: "8",
                        ry: "3"
                    }), (0, r.jsx)("path", {
                        d: "M24 28 C24 28 21 24 21 20 C21 16 24 12 24 12 C24 12 27 16 27 20 C27 24 24 28 24 28 Z"
                    }), (0, r.jsx)("path", {
                        d: "M24 12 C24 12 22 8 24 6 C26 8 24 12 24 12"
                    }), (0, r.jsx)("path", {
                        d: "M16 18 L12 16",
                        strokeWidth: "0.8"
                    }), (0, r.jsx)("path", {
                        d: "M32 18 L36 16",
                        strokeWidth: "0.8"
                    }), (0, r.jsx)("path", {
                        d: "M24 6 L24 2",
                        strokeWidth: "0.8"
                    }), (0, r.jsx)("circle", {
                        cx: "18",
                        cy: "34",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "30",
                        cy: "34",
                        r: "1",
                        fill: "currentColor"
                    }), (0, r.jsx)("circle", {
                        cx: "24",
                        cy: "36",
                        r: "1",
                        fill: "currentColor"
                    })]
                })
            }
            c.Ay.registerPlugin(d.u);
            var q = t(36117),
                U = t.n(q);

            function O(e) {
                let n = U()(),
                    t = U()(e).diff(n, "second");
                if (t <= 0) return {
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                };
                let r = Math.floor(t / 86400),
                    a = Math.floor(t % 86400 / 3600);
                return {
                    days: r,
                    hours: a,
                    minutes: Math.floor(t % 3600 / 60),
                    seconds: t % 60
                }
            }

            function Y() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    {
                        weddingDetails: t
                    } = n,
                    i = (0, L.Rz)(null == t ? void 0 : t.weddingDate, null == t ? void 0 : t.weddingTime),
                    [o, l] = (0, a.useState)(() => O(i)),
                    d = (0, a.useRef)(o);
                return (0, a.useEffect)(() => {
                    let e = setInterval(() => {
                        l(O(i))
                    }, 1e3);
                    return () => clearInterval(e)
                }, [i]), (0, a.useEffect)(() => {
                    let n = d.current;
                    ["days", "hours", "minutes", "seconds"].forEach(t => {
                        if (n[t] !== o[t]) {
                            var r;
                            let n = null == (r = e.current) ? void 0 : r.querySelector(".sol-countdown__value--".concat(t));
                            n && c.Ay.fromTo(n, {
                                y: -4,
                                opacity: .6
                            }, {
                                y: 0,
                                opacity: 1,
                                duration: .3,
                                ease: "power2.out"
                            })
                        }
                    }), d.current = o
                }, [o]), (0, f.L)(() => {
                    c.Ay.set(".sol-countdown__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-countdown__title", {
                        y: 30,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-countdown__cell", {
                        y: 60,
                        opacity: 0,
                        scale: .8,
                        rotateY: -30,
                        transformPerspective: 1e3
                    }), c.Ay.set(".sol-countdown__value", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-countdown__label", {
                        y: 10,
                        opacity: 0
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%"
                        }
                    }).to(".sol-countdown__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-countdown__title", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .7,
                        ease: "back.out(1.5)"
                    }, "-=0.4");
                    let n = c.Ay.utils.toArray(".sol-countdown__cell");
                    c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-countdown__grid",
                            start: "top 85%"
                        }
                    }).to(n, {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        rotateY: 0,
                        duration: .8,
                        stagger: {
                            each: .12,
                            from: "start"
                        },
                        ease: "back.out(1.7)"
                    }), n.forEach((e, n) => {
                        let t = e.querySelector(".sol-countdown__value"),
                            r = e.querySelector(".sol-countdown__label");
                        c.Ay.to(t, {
                            y: 0,
                            opacity: 1,
                            duration: .5,
                            delay: .8 + .12 * n,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: ".sol-countdown__grid",
                                start: "top 85%"
                            }
                        }), c.Ay.to(r, {
                            y: 0,
                            opacity: 1,
                            duration: .4,
                            delay: .9 + .12 * n,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: ".sol-countdown__grid",
                                start: "top 85%"
                            }
                        })
                    })
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "sol-countdown sol-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-countdown__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: N(n.slug, "Save The Date")
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "❖"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-countdown__title sol-font-display",
                                children: N(n.slug, "Counting Down To Forever")
                            })]
                        }), (0, r.jsx)("div", {
                            className: "sol-countdown__grid",
                            children: ["days", "hours", "minutes", "seconds"].map(e => (0, r.jsxs)("div", {
                                className: "sol-countdown__cell",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-countdown__value sol-countdown__value--".concat(e, " sol-font-display"),
                                    children: String(o[e]).padStart(2, "0")
                                }), (0, r.jsx)("span", {
                                    className: "sol-countdown__label sol-font-label",
                                    children: e
                                })]
                            }, e))
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u);
            var H = t(79316);
            t(89159), c.Ay.registerPlugin(d.u);
            let J = ["/assets/royal-premium/ext-couple-hero.jpg", "/assets/royal-premium/ext-mehndi-hands.jpg", "/assets/royal-premium/dl-india-ceremony.jpg", "/assets/royal-premium/dl-india-couple-portrait.jpg", "/assets/royal-premium/dl-india-groom-ritual.jpg", "/assets/royal-premium/dl-india-pheras.jpg"];

            function X() {
                let e = (0, s.d)(),
                    {
                        gallery: n
                    } = e,
                    t = (0, a.useRef)(null),
                    [i, o] = (0, a.useState)(-1),
                    l = new Set(["suraj-sharada-wedding-invitation"]),
                    d = "vineeth-akanksha-wedding-invitation" === e.slug,
                    p = "venkateswar-reddy-milinda-reddy-wedding-invitation" === e.slug,
                    u = d ? ["/assets/signature-of-love/vineeth-akanksha-gallery.jpg"] : (0, L.GP)(n),
                    m = l.has(e.slug) && u.length > 1 ? u.slice(1) : u,
                    h = m.length ? m : J,
                    g = p && 6 === h.length ? [h[0], h[1], h[2], h[3], h[5], h[4]] : h;
                return (0, f.L)(() => {
                    c.Ay.set(".sol-gallery__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-gallery__title", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".sol-gallery__item", {
                        clipPath: "inset(100% 0 0 0)",
                        opacity: 0,
                        y: 30
                    }), c.Ay.set(".sol-gallery__overlay", {
                        opacity: 0
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: t.current,
                            start: "top 85%"
                        }
                    }).to(".sol-gallery__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-gallery__title", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }, "-=0.4"), c.Ay.utils.toArray(".sol-gallery__item").forEach((e, n) => {
                        c.Ay.to(e, {
                            clipPath: "inset(0% 0 0 0)",
                            opacity: 1,
                            y: 0,
                            duration: .9,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: e,
                                start: "top 90%"
                            },
                            delay: n % 3 * .1
                        }), c.Ay.to(e.querySelector(".sol-gallery__image"), {
                            y: n % 2 == 0 ? -15 : 15,
                            ease: "none",
                            scrollTrigger: {
                                trigger: e,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1
                            }
                        }), e.addEventListener("mouseenter", () => {
                            c.Ay.to(e.querySelector(".sol-gallery__image"), {
                                scale: 1.08,
                                duration: .5,
                                ease: "power2.out"
                            }), c.Ay.to(e.querySelector(".sol-gallery__overlay"), {
                                opacity: 1,
                                duration: .3
                            })
                        }), e.addEventListener("mouseleave", () => {
                            c.Ay.to(e.querySelector(".sol-gallery__image"), {
                                scale: 1,
                                duration: .5,
                                ease: "power2.out"
                            }), c.Ay.to(e.querySelector(".sol-gallery__overlay"), {
                                opacity: 0,
                                duration: .3
                            })
                        })
                    })
                }, {
                    scope: t,
                    dependencies: [g.length]
                }), (0, r.jsxs)("section", {
                    className: "sol-gallery sol-section",
                    ref: t,
                    children: [(0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-gallery__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "Our Memories"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "❤"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-gallery__title sol-font-display",
                                children: N(e.slug, "Captured Moments")
                            })]
                        }), (0, r.jsx)("div", {
                            className: "sol-gallery__grid".concat(d ? " sol-gallery__grid--single" : ""),
                            children: g.map((e, n) => (0, r.jsxs)("button", {
                                className: "sol-gallery__item",
                                type: "button",
                                onClick: () => o(n),
                                children: [(0, r.jsx)(T.default, {
                                    src: e,
                                    alt: "Gallery photo ".concat(n + 1),
                                    width: d ? 1600 : 400,
                                    height: d ? 1600 : 500,
                                    className: "sol-gallery__image",
                                    sizes: d ? "(min-width: 768px) 960px, 100vw" : void 0
                                }), (0, r.jsx)("div", {
                                    className: "sol-gallery__overlay",
                                    children: (0, r.jsx)("span", {
                                        className: "sol-gallery__zoom",
                                        children: "+"
                                    })
                                })]
                            }, "".concat(e, "-").concat(n)))
                        })]
                    }), (0, r.jsx)(H.Ay, {
                        open: i >= 0,
                        close: () => o(-1),
                        index: i,
                        slides: g.map(e => ({
                            src: e
                        }))
                    })]
                })
            }
            var Q = t(95664),
                $ = t(67161);
            c.Ay.registerPlugin(d.u);
            let Z = {
                "kaushik-kavya-wedding-invitation": {
                    name: "SS Fotofactory",
                    logo: "/assets/vendor-logos/ss-fotofactory.jpg",
                    instagram: "https://www.instagram.com/ss_fotofactory",
                    tagline: "Award Winning Photographer",
                    description: "Capturing timeless moments across the globe — from Hyderabad to Dubai, the United States & the Maldives."
                }
            };

            function K() {
                let e = (0, a.useRef)(null),
                    {
                        slug: n
                    } = (0, s.d)(),
                    t = Z[n];
                return t ? ((0, f.L)(() => {
                    c.Ay.set(".sol-photog__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-photog__title", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".sol-photog__card", {
                        y: 60,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-photog__logo", {
                        scale: 0,
                        rotate: -180
                    }), c.Ay.set(".sol-photog__name", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-photog__tagline", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".sol-photog__desc", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".sol-photog__btn", {
                        y: 20,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%"
                        }
                    }).to(".sol-photog__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-photog__title", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }, "-=0.4"), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-photog__card",
                            start: "top 85%"
                        }
                    }).to(".sol-photog__card", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-photog__logo", {
                        scale: 1,
                        rotate: 0,
                        duration: .6,
                        ease: "back.out(2)"
                    }, "-=0.4").to(".sol-photog__name", {
                        y: 0,
                        opacity: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.3").to(".sol-photog__tagline", {
                        y: 0,
                        opacity: 1,
                        duration: .4
                    }, "-=0.2").to(".sol-photog__desc", {
                        y: 0,
                        opacity: 1,
                        duration: .4
                    }, "-=0.2").to(".sol-photog__btn", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .5,
                        ease: "back.out(1.5)"
                    }, "-=0.2")
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "sol-photog sol-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-photog__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "Captured By"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: (0, r.jsx)(Q.A, {
                                        size: 14
                                    })
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-photog__title sol-font-display",
                                children: "The Photographer"
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-photog__card",
                            children: [(0, r.jsx)("div", {
                                className: "sol-photog__logo",
                                children: (0, r.jsx)(T.default, {
                                    src: t.logo,
                                    alt: t.name,
                                    width: 72,
                                    height: 72,
                                    className: "sol-photog__logo-img",
                                    unoptimized: !0,
                                    loading: "eager"
                                })
                            }), (0, r.jsx)("h3", {
                                className: "sol-photog__name sol-font-accent",
                                children: t.name
                            }), (0, r.jsx)("p", {
                                className: "sol-photog__tagline sol-font-label",
                                children: t.tagline
                            }), (0, r.jsx)("p", {
                                className: "sol-photog__desc sol-font-body",
                                children: t.description
                            }), (0, r.jsxs)("a", {
                                href: t.instagram,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "sol-photog__btn",
                                children: [(0, r.jsx)($.A, {
                                    size: 16,
                                    strokeWidth: 2
                                }), "View on Instagram"]
                            })]
                        })]
                    })
                })) : null
            }

            function ee() {
                var e;
                let n = (0, a.useRef)(null),
                    {
                        videoSection: t,
                        sectionVisibility: i,
                        slug: o
                    } = (0, s.d)(),
                    l = "vineeth-akanksha-wedding-invitation" === o;
                if ((null == i ? void 0 : i.showVideo) === !1) return null;
                let d = l ? "/assets/signature-of-love/vineeth-akanksha-reel.mp4" : null != (e = null == t ? void 0 : t.videoUrl) ? e : null;
                if (!d) return null;
                let p = (null == t ? void 0 : t.videoTitle) || "Our Story",
                    u = l || (null == t ? void 0 : t.videoOrientation) === "portrait",
                    m = l ? null : function(e) {
                        let n = e.match(/(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
                        return n ? n[1] : null
                    }(d),
                    h = m || l ? null : function(e) {
                        let n = e.match(/vimeo\.com\/(\d+)/);
                        return n ? n[1] : null
                    }(d);
                return (0, f.L)(() => {
                    c.Ay.from(".sol-video__header", {
                        scrollTrigger: {
                            trigger: n.current,
                            start: "top 85%"
                        },
                        y: 30,
                        opacity: 0,
                        duration: .7
                    }), c.Ay.from(".sol-video__player", {
                        scrollTrigger: {
                            trigger: ".sol-video__player",
                            start: "top 88%"
                        },
                        y: 40,
                        opacity: 0,
                        scale: .96,
                        duration: .8
                    })
                }, {
                    scope: n
                }), (0, r.jsx)("section", {
                    className: "sol-video sol-section".concat(u ? " sol-video--portrait" : ""),
                    ref: n,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-video__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "Watch"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: "►"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-video__title sol-font-display",
                                children: p
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-video__player",
                            children: [m && (0, r.jsx)("iframe", {
                                className: "sol-video__iframe",
                                src: "https://www.youtube.com/embed/".concat(m, "?rel=0&modestbranding=1&vq=hd1080&hd=1"),
                                title: p,
                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                allowFullScreen: !0,
                                loading: "lazy"
                            }), h && (0, r.jsx)("iframe", {
                                className: "sol-video__iframe",
                                src: "https://player.vimeo.com/video/".concat(h, "?byline=0&portrait=0"),
                                title: p,
                                allow: "autoplay; fullscreen; picture-in-picture",
                                allowFullScreen: !0,
                                loading: "lazy"
                            }), !m && !h && (0, r.jsx)("video", {
                                className: "sol-video__native",
                                controls: !0,
                                preload: "metadata",
                                playsInline: !0,
                                poster: l ? "/assets/signature-of-love/vineeth-akanksha-reel-poster.jpg" : void 0,
                                children: (0, r.jsx)("source", {
                                    src: d,
                                    type: "video/mp4"
                                })
                            })]
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u);
            var en = t(21873),
                et = t(76561);

            function er() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    {
                        venue: t
                    } = n,
                    i = (null == t ? void 0 : t.venueName) || N(n.slug, "Wedding Venue"),
                    o = (null == t ? void 0 : t.venueAddress) || "",
                    l = (null == t ? void 0 : t.venueDirectionsUrl) || "https://www.google.com/maps/search/?api=1&query=".concat(encodeURIComponent("".concat(i, " ").concat(o)));
                return (0, f.L)(() => {
                    c.Ay.set(".sol-venue__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-venue__title", {
                        y: 25,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-venue__card", {
                        y: 60,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-venue__pin", {
                        scale: 0,
                        rotate: -180
                    }), c.Ay.set(".sol-venue__name", {
                        y: 20,
                        opacity: 0
                    }), c.Ay.set(".sol-venue__address", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.set(".sol-venue__btn", {
                        y: 20,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%"
                        }
                    }).to(".sol-venue__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-venue__title", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }, "-=0.4"), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-venue__card",
                            start: "top 85%"
                        }
                    }).to(".sol-venue__card", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-venue__pin", {
                        scale: 1,
                        rotate: 0,
                        duration: .6,
                        ease: "back.out(2)"
                    }, "-=0.4").to(".sol-venue__name", {
                        y: 0,
                        opacity: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.3").to(".sol-venue__address", {
                        y: 0,
                        opacity: 1,
                        duration: .4
                    }, "-=0.2").to(".sol-venue__btn", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .5,
                        ease: "back.out(1.5)"
                    }, "-=0.2"), c.Ay.to(".sol-venue__pin", {
                        y: -3,
                        duration: 1.5,
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: !0,
                        delay: 1.5
                    })
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "sol-venue sol-section",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-container",
                        children: [(0, r.jsxs)("div", {
                            className: "sol-venue__header",
                            children: [(0, r.jsx)("p", {
                                className: "sol-font-label",
                                children: "Location"
                            }), (0, r.jsxs)("div", {
                                className: "sol-divider",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__icon",
                                    children: (0, r.jsx)(en.A, {
                                        size: 14
                                    })
                                }), (0, r.jsx)("span", {
                                    className: "sol-divider__line"
                                })]
                            }), (0, r.jsx)("h2", {
                                className: "sol-venue__title sol-font-display",
                                children: "The Venue"
                            })]
                        }), (0, r.jsxs)("div", {
                            className: "sol-venue__card",
                            children: [(0, r.jsx)("div", {
                                className: "sol-venue__pin",
                                children: (0, r.jsx)(en.A, {
                                    size: 20,
                                    strokeWidth: 1.5
                                })
                            }), (0, r.jsx)("h3", {
                                className: "sol-venue__name sol-font-accent",
                                children: i
                            }), o && (0, r.jsx)("p", {
                                className: "sol-venue__address sol-font-body",
                                children: o
                            }), (0, r.jsxs)("a", {
                                href: l,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "sol-venue__btn",
                                children: [(0, r.jsx)(et.A, {
                                    size: 14,
                                    strokeWidth: 2
                                }), "Get Directions"]
                            })]
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u);
            var ea = t(60890),
                es = t(98267);

            function ei() {
                let e = (0, a.useRef)(null),
                    {
                        livestream: n,
                        sectionVisibility: t,
                        slug: i
                    } = (0, s.d)();
                if ((null == t ? void 0 : t.showLivestream) === !1 || !(null == n ? void 0 : n.livestreamEnabled) || !(null == n ? void 0 : n.livestreamUrl)) return null;
                let o = (0, es.e)(n.livestreamUrl, i);
                return (0, f.L)(() => {
                    c.Ay.from(".sol-live__card", {
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 85%"
                        },
                        y: 40,
                        opacity: 0,
                        scale: .96,
                        duration: .8
                    }), c.Ay.to(".sol-live__dot", {
                        scale: 1.4,
                        opacity: .5,
                        duration: .8,
                        ease: "sine.inOut",
                        yoyo: !0,
                        repeat: -1
                    })
                }, {
                    scope: e
                }), (0, r.jsx)("section", {
                    className: "sol-live sol-section",
                    ref: e,
                    children: (0, r.jsx)("div", {
                        className: "sol-container",
                        children: (0, r.jsxs)("div", {
                            className: "sol-live__card",
                            children: [(0, r.jsxs)("div", {
                                className: "sol-live__badge sol-font-label",
                                children: [(0, r.jsx)("span", {
                                    className: "sol-live__dot"
                                }), "Live Stream"]
                            }), (0, r.jsx)("h2", {
                                className: "sol-live__title sol-font-display",
                                children: "Watch Live"
                            }), (0, r.jsx)("p", {
                                className: "sol-live__text sol-font-body",
                                children: "Can't make it in person? Join us virtually as we celebrate this beautiful moment together."
                            }), (0, r.jsxs)("a", {
                                href: o,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "sol-btn sol-btn--primary sol-live__btn",
                                children: [(0, r.jsx)(ea.A, {
                                    size: 18,
                                    strokeWidth: 2
                                }), "Join Live Stream"]
                            }), (0, r.jsx)("p", {
                                className: "sol-live__note sol-font-body",
                                children: "The live stream will begin 30 minutes before the ceremony."
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u);
            var eo = t(61817);

            function el() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    {
                        rsvpSettings: i,
                        events: o
                    } = n,
                    [l, d] = (0, a.useState)(!1),
                    [p, u] = (0, a.useState)(!1),
                    [m, h] = (0, a.useState)(""),
                    [g, _] = (0, a.useState)(""),
                    [v, y] = (0, a.useState)([]),
                    [x, b] = (0, a.useState)("1"),
                    [j, w] = (0, a.useState)("0"),
                    k = o ? Array.from({
                        length: 8
                    }, (e, n) => n + 1).filter(e => o["event".concat(e, "Enabled")]).map(e => ({
                        id: "event".concat(e),
                        name: o["event".concat(e, "Name")] || "",
                        date: o["event".concat(e, "Date")] || ""
                    })).filter(e => e.name.trim()) : [],
                    C = "yes" === g && k.length > 1;
                (0, f.L)(() => {
                    var n, t;
                    c.Ay.set(".sol-rsvp__header", {
                        y: 50,
                        opacity: 0
                    }), c.Ay.set(".sol-rsvp__title", {
                        y: 25,
                        opacity: 0,
                        scale: .95
                    }), c.Ay.set(".sol-rsvp__text", {
                        y: 30,
                        opacity: 0
                    }), c.Ay.set(".sol-rsvp__field", {
                        x: -30,
                        opacity: 0
                    }), c.Ay.set(".sol-rsvp__actions", {
                        y: 20,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-rsvp__header",
                            start: "top 85%"
                        }
                    }).to(".sol-rsvp__header", {
                        y: 0,
                        opacity: 1,
                        duration: .8,
                        ease: "power3.out"
                    }).to(".sol-rsvp__title", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .6,
                        ease: "back.out(1.5)"
                    }, "-=0.4"), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: ".sol-rsvp__content",
                            start: "top 85%"
                        }
                    }).to(".sol-rsvp__text", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }).to(".sol-rsvp__field", {
                        x: 0,
                        opacity: 1,
                        duration: .5,
                        stagger: .12,
                        ease: "power3.out"
                    }, "-=0.3").to(".sol-rsvp__actions", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .5,
                        ease: "back.out(1.5)"
                    }, "-=0.2");
                    let r = null == (n = e.current) ? void 0 : n.querySelectorAll(".sol-rsvp__input, .sol-rsvp__select");
                    null == r || r.forEach(e => {
                        e.addEventListener("focus", () => {
                            c.Ay.to(e, {
                                scale: 1.02,
                                borderColor: "var(--sol-burgundy)",
                                duration: .2
                            })
                        }), e.addEventListener("blur", () => {
                            c.Ay.to(e, {
                                scale: 1,
                                borderColor: "var(--sol-border)",
                                duration: .2
                            })
                        })
                    });
                    let a = null == (t = e.current) ? void 0 : t.querySelector(".sol-btn--primary");
                    a && (a.addEventListener("mouseenter", () => c.Ay.to(a, {
                        scale: 1.05,
                        y: -2,
                        duration: .2
                    })), a.addEventListener("mouseleave", () => c.Ay.to(a, {
                        scale: 1,
                        y: 0,
                        duration: .2
                    })))
                }, {
                    scope: e
                });
                let A = async e => {
                    if (e.preventDefault(), !(null == i ? void 0 : i.rsvpEmail)) return;
                    let r = new FormData(e.currentTarget),
                        a = r.get("name"),
                        s = r.get("email");
                    u(!0), h("");
                    let o = await (0, eo.A)({
                        rsvpEmail: i.rsvpEmail,
                        rsvpSubject: i.rsvpSubject || N(n.slug, "Wedding RSVP"),
                        invitationSlug: n.slug,
                        formData: {
                            name: a,
                            attending: "yes" === g,
                            email: s,
                            adults: x,
                            kids: j,
                            events: C ? v.map(e => {
                                var n, t;
                                return null != (t = null == (n = k.find(n => n.id === e)) ? void 0 : n.name) ? t : e
                            }) : void 0
                        }
                    });
                    if (u(!1), !o.success) return void h(o.error || "Something went wrong. Please try again.");
                    d(!0), Promise.resolve().then(t.bind(t, 71708)).then(e => {
                        e.default({
                            particleCount: 100,
                            spread: 70,
                            origin: {
                                y: .6
                            },
                            colors: ["#722F37", "#D4A373", "#FEFAE0", "#CCD5AE", "#E9EDC9"]
                        })
                    })
                };
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "\n  .sol-rsvp__events {\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    margin-top: 4px;\n    width: 100%;\n  }\n  .sol-rsvp__event-item {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    padding: 11px 16px;\n    border: 1px solid var(--sol-border, rgba(114, 47, 55, 0.2));\n    border-radius: 6px;\n    cursor: pointer;\n    transition: border-color 0.2s ease, background 0.2s ease;\n    background: rgba(255, 255, 255, 0.5);\n  }\n  .sol-rsvp__event-item:hover {\n    border-color: rgba(114, 47, 55, 0.4);\n    background: rgba(114, 47, 55, 0.04);\n  }\n  .sol-rsvp__event-item.is-selected {\n    border-color: var(--sol-burgundy, #722f37);\n    background: rgba(114, 47, 55, 0.06);\n  }\n  .sol-rsvp__event-check { display: none; }\n  .sol-rsvp__event-tick {\n    flex-shrink: 0;\n    width: 20px;\n    height: 20px;\n    border: 1.5px solid rgba(114, 47, 55, 0.35);\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    transition: border-color 0.2s ease, background 0.2s ease;\n  }\n  .sol-rsvp__event-item.is-selected .sol-rsvp__event-tick {\n    border-color: var(--sol-burgundy, #722f37);\n    background: var(--sol-burgundy, #722f37);\n  }\n  .sol-rsvp__event-name {\n    flex: 1;\n    font-family: inherit;\n    font-size: 0.95rem;\n    color: var(--sol-text, #2d2020);\n  }\n  .sol-rsvp__event-date {\n    font-size: 0.75rem;\n    color: var(--sol-text-muted, #888);\n  }\n  .sol-rsvp__guest-row {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 16px;\n    width: 100%;\n  }\n  .sol-rsvp__field-label-top {\n    font-size: 0.78rem;\n    text-transform: uppercase;\n    letter-spacing: 0.08em;\n    color: var(--sol-text-muted, #888);\n    margin-bottom: 6px;\n    display: block;\n  }\n"
                        }
                    }), (0, r.jsx)("section", {
                        className: "sol-rsvp sol-section",
                        ref: e,
                        children: (0, r.jsxs)("div", {
                            className: "sol-container",
                            children: [(0, r.jsxs)("div", {
                                className: "sol-rsvp__header",
                                children: [(0, r.jsx)("p", {
                                    className: "sol-font-label",
                                    children: "RSVP"
                                }), (0, r.jsxs)("div", {
                                    className: "sol-divider",
                                    children: [(0, r.jsx)("span", {
                                        className: "sol-divider__line"
                                    }), (0, r.jsx)("span", {
                                        className: "sol-divider__icon",
                                        children: "❤"
                                    }), (0, r.jsx)("span", {
                                        className: "sol-divider__line"
                                    })]
                                }), (0, r.jsx)("h2", {
                                    className: "sol-rsvp__title sol-font-display",
                                    children: "Kindly Respond"
                                })]
                            }), (0, r.jsx)("div", {
                                className: "sol-rsvp__content",
                                children: l ? (0, r.jsxs)("div", {
                                    className: "sol-rsvp__success",
                                    children: [(0, r.jsx)("p", {
                                        className: "sol-font-accent",
                                        style: {
                                            fontSize: "2rem",
                                            color: "var(--sol-burgundy)",
                                            marginBottom: "1rem"
                                        },
                                        children: "Thank You!"
                                    }), (0, r.jsx)("p", {
                                        className: "sol-font-body",
                                        style: {
                                            color: "var(--sol-text-muted)"
                                        },
                                        children: "We have received your response and look forward to celebrating with you."
                                    })]
                                }) : (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("p", {
                                        className: "sol-rsvp__text sol-font-body",
                                        children: N(n.slug, "Your presence would mean the world to us. Please let us know if you can join our celebration.")
                                    }), (0, r.jsxs)("form", {
                                        className: "sol-rsvp__form",
                                        onSubmit: A,
                                        children: [(0, r.jsx)("div", {
                                            className: "sol-rsvp__field",
                                            children: (0, r.jsx)("input", {
                                                type: "text",
                                                name: "name",
                                                placeholder: "Your Full Name",
                                                required: !0,
                                                className: "sol-rsvp__input sol-font-body"
                                            })
                                        }), (0, r.jsx)("div", {
                                            className: "sol-rsvp__field",
                                            children: (0, r.jsx)("input", {
                                                type: "email",
                                                name: "email",
                                                placeholder: "Your Email Address",
                                                required: !0,
                                                className: "sol-rsvp__input sol-font-body"
                                            })
                                        }), (0, r.jsx)("div", {
                                            className: "sol-rsvp__field",
                                            children: (0, r.jsxs)("select", {
                                                name: "attending",
                                                required: !0,
                                                className: "sol-rsvp__select sol-font-body",
                                                value: g,
                                                onChange: e => _(e.target.value),
                                                children: [(0, r.jsx)("option", {
                                                    value: "",
                                                    disabled: !0,
                                                    children: "Will you attend?"
                                                }), (0, r.jsx)("option", {
                                                    value: "yes",
                                                    children: "Joyfully Accept"
                                                }), (0, r.jsx)("option", {
                                                    value: "no",
                                                    children: "Regretfully Decline"
                                                })]
                                            })
                                        }), C && (0, r.jsxs)("div", {
                                            className: "sol-rsvp__field",
                                            children: [(0, r.jsx)("span", {
                                                className: "sol-rsvp__field-label-top sol-font-label",
                                                children: "Events You'll Attend"
                                            }), (0, r.jsx)("div", {
                                                className: "sol-rsvp__events",
                                                children: k.map(e => {
                                                    let n = v.includes(e.id);
                                                    return (0, r.jsxs)("label", {
                                                        className: "sol-rsvp__event-item".concat(n ? " is-selected" : ""),
                                                        children: [(0, r.jsx)("input", {
                                                            type: "checkbox",
                                                            checked: n,
                                                            onChange: () => {
                                                                var n;
                                                                return n = e.id, void y(e => e.includes(n) ? e.filter(e => e !== n) : [...e, n])
                                                            },
                                                            className: "sol-rsvp__event-check"
                                                        }), (0, r.jsx)("span", {
                                                            className: "sol-rsvp__event-tick",
                                                            "aria-hidden": "true",
                                                            children: n && (0, r.jsx)("svg", {
                                                                width: "10",
                                                                height: "8",
                                                                viewBox: "0 0 10 8",
                                                                fill: "none",
                                                                children: (0, r.jsx)("path", {
                                                                    d: "M1 4L3.8 7L9 1",
                                                                    stroke: "white",
                                                                    strokeWidth: "1.8",
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round"
                                                                })
                                                            })
                                                        }), (0, r.jsx)("span", {
                                                            className: "sol-rsvp__event-name",
                                                            children: e.name
                                                        }), e.date && (0, r.jsx)("span", {
                                                            className: "sol-rsvp__event-date",
                                                            children: e.date
                                                        })]
                                                    }, e.id)
                                                })
                                            })]
                                        }), "yes" === g && (0, r.jsx)("div", {
                                            className: "sol-rsvp__field",
                                            children: (0, r.jsxs)("div", {
                                                className: "sol-rsvp__guest-row",
                                                children: [(0, r.jsxs)("div", {
                                                    children: [(0, r.jsx)("span", {
                                                        className: "sol-rsvp__field-label-top sol-font-label",
                                                        children: "Adults"
                                                    }), (0, r.jsx)("select", {
                                                        className: "sol-rsvp__select sol-font-body",
                                                        value: x,
                                                        onChange: e => b(e.target.value),
                                                        children: [1, 2, 3, 4, 5, 6, 7, 8].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                }), (0, r.jsxs)("div", {
                                                    children: [(0, r.jsx)("span", {
                                                        className: "sol-rsvp__field-label-top sol-font-label",
                                                        children: "Children"
                                                    }), (0, r.jsx)("select", {
                                                        className: "sol-rsvp__select sol-font-body",
                                                        value: j,
                                                        onChange: e => w(e.target.value),
                                                        children: [0, 1, 2, 3, 4, 5, 6].map(e => (0, r.jsx)("option", {
                                                            value: e,
                                                            children: e
                                                        }, e))
                                                    })]
                                                })]
                                            })
                                        }), m && (0, r.jsx)("p", {
                                            style: {
                                                color: "#c53030",
                                                fontSize: "0.9rem",
                                                textAlign: "center"
                                            },
                                            children: m
                                        }), (0, r.jsx)("div", {
                                            className: "sol-rsvp__actions",
                                            children: (0, r.jsx)("button", {
                                                type: "submit",
                                                className: "sol-btn sol-btn--primary",
                                                disabled: p || !g,
                                                children: p ? "Sending..." : "Send RSVP"
                                            })
                                        })]
                                    })]
                                })
                            })]
                        })
                    })]
                })
            }

            function ec() {
                let e = (0, a.useRef)(null),
                    n = (0, s.d)(),
                    {
                        coupleDetails: t
                    } = n,
                    i = M(n.slug),
                    o = E(n.slug),
                    l = (null == t ? void 0 : t.groomFirstName) || "Vihaan",
                    d = (null == t ? void 0 : t.brideFirstName) || "Ananya",
                    [p, u] = o ? [d, l] : [l, d];
                return (0, f.L)(() => {
                    c.Ay.set(".sol-footer__monogram", {
                        y: 30,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.set(".sol-footer__names", {
                        y: 40,
                        opacity: 0,
                        scale: .9
                    }), c.Ay.set(".sol-footer__message", {
                        y: 25,
                        opacity: 0
                    }), c.Ay.set(".sol-footer__divider", {
                        scaleX: 0
                    }), c.Ay.set(".sol-footer__brand-link", {
                        y: 15,
                        opacity: 0
                    }), c.Ay.timeline({
                        scrollTrigger: {
                            trigger: e.current,
                            start: "top 90%"
                        }
                    }).to(".sol-footer__monogram", {
                        y: 0,
                        opacity: .9,
                        scale: 1,
                        duration: .9,
                        ease: "power3.out"
                    }).to(".sol-footer__names", {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: .8,
                        ease: "power3.out"
                    }, "-=0.5").to(".sol-footer__message", {
                        y: 0,
                        opacity: 1,
                        duration: .6,
                        ease: "power2.out"
                    }, "-=0.4").to(".sol-footer__divider", {
                        scaleX: 1,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.2").to(".sol-footer__brand-link", {
                        y: 0,
                        opacity: 1,
                        duration: .4
                    }, "-=0.1")
                }, {
                    scope: e
                }), (0, r.jsx)("footer", {
                    className: "sol-footer",
                    ref: e,
                    children: (0, r.jsxs)("div", {
                        className: "sol-footer__content",
                        children: [i && (0, r.jsx)(T.default, {
                            src: i.src,
                            alt: i.alt,
                            width: 260,
                            height: 260,
                            className: "sol-footer__monogram",
                            unoptimized: !0
                        }), (0, r.jsxs)("p", {
                            className: "sol-footer__names sol-font-accent",
                            children: [p, " & ", u]
                        }), (0, r.jsx)("p", {
                            className: "sol-footer__message sol-font-body",
                            children: N(n.slug, "With love and gratitude, we thank you for being part of our journey.")
                        }), (0, r.jsx)("div", {
                            className: "sol-footer__divider"
                        }), (0, r.jsxs)("a", {
                            href: "https://myshaadhilink.in",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "sol-footer__brand-link",
                            children: [(0, r.jsx)("span", {
                                className: "sol-footer__brand-text",
                                children: "This invitation is made by"
                            }), (0, r.jsx)("span", {
                                className: "sol-footer__brand-name",
                                children: "MyShaadhiLink"
                            })]
                        })]
                    })
                })
            }
            c.Ay.registerPlugin(d.u), c.Ay.registerPlugin(d.u);
            var ed = t(79606);

            function ep(e) {
                var n, t, p;
                let {
                    invitation: m,
                    guestName: g,
                    embed: v = !1,
                    demo: f = !1
                } = e, {
                    coupleDetails: x,
                    sectionVisibility: b,
                    backgroundMusic: j
                } = m, [w, N] = (0, a.useState)(v), k = (0, a.useRef)(null), [C, A] = (0, a.useState)(!1), T = (null == x ? void 0 : x.groomFirstName) || "Vihaan", L = (null == x ? void 0 : x.brideFirstName) || "Ananya", z = E(m.slug), M = "vyas-sonyali-reception-invitation" === m.slug, D = "vyas-sonyali-reception-invitation" === m.slug, R = v ? null : null != (p = null == j || null == (t = j.musicFile) || null == (n = t.node) ? void 0 : n.mediaItemUrl) ? p : null, F = "".concat(u().variable, " ").concat(h().variable, " ").concat(_().variable, " ").concat(y().variable);
                (0, a.useEffect)(() => {
                    if (!R || v) return;
                    let e = new Audio(R);
                    return e.loop = !0, e.volume = .5, e.onplay = () => A(!0), e.onpause = () => A(!1), k.current = e, () => {
                        e.pause(), e.src = "", k.current = null
                    }
                }, [R, v]), (0, o._)({
                    shouldPause: () => !!k.current && !k.current.paused,
                    pause: () => {
                        var e;
                        return null == (e = k.current) ? void 0 : e.pause()
                    },
                    resume: () => {
                        var e;
                        null == (e = k.current) || e.play().catch(() => {})
                    }
                });
                let I = (0, a.useCallback)(() => {
                        var e;
                        null == (e = k.current) || e.play().catch(() => {}), N(!0)
                    }, []),
                    V = (0, a.useCallback)(() => {
                        let e = k.current;
                        e && (e.paused ? e.play().catch(() => {}) : e.pause())
                    }, []);
                return (0, a.useEffect)(() => {
                    w || window.scrollTo({
                        top: 0,
                        behavior: "auto"
                    })
                }, [w]), (0, a.useEffect)(() => {
                    let e = new l.default({
                        duration: 1.2,
                        easing: e => 1 - Math.pow(1 - e, 4),
                        touchMultiplier: 1.5
                    });
                    e.on("scroll", d.u.update);
                    let n = n => {
                        e.raf(1e3 * n)
                    };
                    c.Ay.ticker.add(n), c.Ay.ticker.lagSmoothing(0);
                    let t = () => {
                        requestAnimationFrame(() => d.u.refresh())
                    };
                    return t(), window.addEventListener("load", t), () => {
                        window.removeEventListener("load", t), c.Ay.ticker.remove(n), e.destroy()
                    }
                }, []), (0, r.jsx)(s.A, {
                    invitation: m,
                    children: (0, r.jsx)(i.A, {
                        musicUrl: R,
                        children: (0, r.jsxs)("div", {
                            className: "sol-royal-emerald sol-slug--".concat(m.slug, " ").concat(F).concat(v ? " sol-royal-emerald--embed" : ""),
                            children: [v && (0, r.jsx)("style", {
                                children: "\n              html, body { scrollbar-width: none; -ms-overflow-style: none; overflow-x: hidden; }\n              html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }\n            "
                            }), !w && !v && (0, r.jsx)(S, {
                                groomName: T,
                                brideName: L,
                                brideFirst: z,
                                onOpen: I
                            }), w && (0, r.jsxs)("main", {
                                children: [(null == b ? void 0 : b.showHero) !== !1 && (0, r.jsx)(P, {
                                    guestName: g
                                }), (null == b ? void 0 : b.showCouple) !== !1 && (0, r.jsx)(W, {}), D && (0, r.jsx)(G, {}), (null == b ? void 0 : b.showEvents) !== !1 && (0, r.jsx)(B, {}), (null == b ? void 0 : b.showCountdown) !== !1 && (0, r.jsx)(Y, {}), (null == b ? void 0 : b.showGallery) !== !1 && !M && (0, r.jsx)(X, {}), (0, r.jsx)(K, {}), (0, r.jsx)(ee, {}), (null == b ? void 0 : b.showVenue) !== !1 && (0, r.jsx)(er, {}), (0, r.jsx)(ei, {}), (null == b ? void 0 : b.showRsvp) !== !1 && (0, r.jsx)(el, {}), (0, r.jsx)(ec, {})]
                            }), !v && R && (0, r.jsxs)("button", {
                                type: "button",
                                className: "sol-music".concat(C ? " sol-music--playing" : ""),
                                onClick: V,
                                children: [(0, r.jsx)("span", {
                                    className: "sol-music__icon",
                                    "aria-hidden": "true",
                                    children: "♪"
                                }), (0, r.jsx)("span", {
                                    className: "sol-music__text",
                                    children: C ? "Sound On" : "Sound Off"
                                })]
                            }), !v && f && (0, r.jsx)(ed.A, {
                                visible: w,
                                templateName: "Signature of Love",
                                price: "2,999"
                            })]
                        })
                    })
                })
            }
            c.Ay.registerPlugin(d.u)
        }
    },
    e => {
        e.O(0, [9783, 591, 1411, 6549, 6203, 8682, 1244, 3074, 6698, 2980, 9364, 5592, 1356, 1540, 9230, 2688, 8441, 1255, 7358], () => e(e.s = 60690)), _N_E = e.O()
    }
]);