"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6976], {
        18001: (e, s, t) => {
            t.r(s), t.d(s, {
                TEMPLATES: () => r,
                TemplateCard: () => a,
                TemplateGrid: () => o,
                default: () => c
            });
            var l = t(95155),
                i = t(12115);
            let r = [{
                name: "Signature of Love",
                slug: "signature-of-love",
                category: "Premium",
                price: "2,999",
                src: "/invitation/signature-of-love?to=Guest&embed=true&embedDelay=0",
                demoUrl: "/invitation/signature-of-love?to=Guest&demo=true",
                controllable: !0
            }, {
                name: "Royal Premium",
                slug: "royal-premium",
                category: "Premium",
                price: "3,999",
                src: "/invitation/priya-arjun-wedding?to=Guest&embed=true&embedDelay=0",
                demoUrl: "/invitation/priya-arjun-wedding?to=Guest&demo=true",
                controllable: !0
            }, {
                name: "South Indian",
                slug: "south-indian",
                category: "Premium",
                price: "3,999",
                src: "/invitation/traditional-invitation?to=Guest&embed=true&embedDelay=0",
                demoUrl: "/invitation/traditional-invitation?to=Guest&demo=true",
                controllable: !0
            }, {
                name: "Christian Elegance",
                slug: "christian-elegance",
                category: "Premium",
                price: "3,999",
                src: "/invitation/christian-elegance?to=Guest&embed=true&embedDelay=0",
                demoUrl: "/invitation/christian-elegance?to=Guest&demo=true",
                controllable: !0
            }, {
                name: "Classic",
                slug: "classic",
                category: "Standard",
                price: "2,999",
                src: "/api/embed-proxy?url=https://invite.myshaadhilink.in/invitation/arjun-priya-wedding&delay=3000",
                demoUrl: "https://invite.myshaadhilink.in/invitation/arjun-priya-wedding"
            }];

            function n(e) {
                let {
                    template: s
                } = e, t = (0, i.useRef)(null), r = (0, i.useRef)(null), [n, a] = (0, i.useState)(.6), [o, c] = (0, i.useState)(!1), d = (0, i.useRef)(null);
                (0, i.useEffect)(() => {
                    let e = t.current;
                    if (!e) return;
                    let s = () => a(e.clientWidth / 375);
                    s();
                    let l = new ResizeObserver(s);
                    return l.observe(e), () => l.disconnect()
                }, []);
                let u = (0, i.useCallback)(() => {
                        s.controllable && (c(!0), d.current = setTimeout(() => {
                            var e, s;
                            c(!1), null == (s = r.current) || null == (e = s.contentWindow) || e.postMessage("embedStart", "*")
                        }, 700))
                    }, [s.controllable]),
                    m = (0, i.useCallback)(() => {
                        var e, t;
                        s.controllable && (d.current && clearTimeout(d.current), c(!1), null == (t = r.current) || null == (e = t.contentWindow) || e.postMessage("embedStop", "*"))
                    }, [s.controllable]);
                return (0, i.useEffect)(() => () => {
                    d.current && clearTimeout(d.current)
                }, []), (0, l.jsxs)("div", {
                    className: "iv-tpl__phone",
                    ref: t,
                    onMouseEnter: u,
                    onMouseLeave: m,
                    children: [(0, l.jsx)("div", {
                        className: "iv-tpl__scaler",
                        style: {
                            transform: "scale(".concat(n, ")")
                        },
                        children: (0, l.jsx)("iframe", {
                            ref: r,
                            src: s.src,
                            className: "iv-tpl__iframe",
                            title: "".concat(s.name, " Preview"),
                            loading: "lazy"
                        })
                    }), o && (0, l.jsx)("div", {
                        className: "iv-tpl__tap-overlay",
                        children: (0, l.jsx)("div", {
                            className: "iv-tpl__tap-ripple"
                        })
                    })]
                })
            }

            function a(e) {
                let {
                    template: s
                } = e, t = "/templates/".concat(s.slug), i = s.demoUrl.startsWith("http");
                return (0, l.jsxs)("div", {
                    className: "iv-tpl__card iv-tpl__card--clickable",
                    onClick: () => {
                        window.location.href = t
                    },
                    role: "link",
                    tabIndex: 0,
                    onKeyDown: e => {
                        "Enter" === e.key && (window.location.href = t)
                    },
                    children: [(0, l.jsx)("div", {
                        className: "iv-tpl__phone-wrapper",
                        children: (0, l.jsx)(n, {
                            template: s
                        })
                    }), (0, l.jsxs)("div", {
                        className: "iv-tpl__info",
                        children: [(0, l.jsx)("h3", {
                            className: "iv-tpl__name",
                            children: s.name
                        }), (0, l.jsx)("p", {
                            className: "iv-tpl__category",
                            children: s.category
                        }), (0, l.jsxs)("p", {
                            className: "iv-tpl__price iv-font-display",
                            children: [(0, l.jsx)("span", {
                                className: "iv-tpl__currency",
                                children: "₹"
                            }), s.price]
                        }), (0, l.jsxs)("div", {
                            className: "iv-tpl__actions",
                            children: [(0, l.jsxs)("a", {
                                href: s.demoUrl,
                                className: "iv-tpl__btn iv-tpl__btn--demo",
                                target: i ? "_blank" : void 0,
                                rel: i ? "noopener noreferrer" : void 0,
                                onClick: e => e.stopPropagation(),
                                children: [(0, l.jsx)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: (0, l.jsx)("polygon", {
                                        points: "5 3 19 12 5 21 5 3"
                                    })
                                }), "Demo"]
                            }), (0, l.jsxs)("a", {
                                href: "https://wa.me/919553143929?text=Hi, I'm interested in the ".concat(s.name, " template (₹").concat(s.price, ")"),
                                className: "iv-tpl__btn iv-tpl__btn--buy",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                onClick: e => e.stopPropagation(),
                                children: [(0, l.jsx)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: (0, l.jsx)("path", {
                                        d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                    })
                                }), "Buy Now"]
                            })]
                        })]
                    })]
                })
            }

            function o(e) {
                let {
                    excludeSlug: s
                } = e, t = s ? r.filter(e => e.slug !== s) : r;
                return (0, l.jsx)("div", {
                    className: "iv-tpl__grid",
                    children: t.map(e => (0, l.jsx)(a, {
                        template: e
                    }, e.name))
                })
            }

            function c() {
                return (0, l.jsx)("section", {
                    className: "iv-tpl",
                    id: "templates",
                    children: (0, l.jsxs)("div", {
                        className: "iv-tpl__inner",
                        children: [(0, l.jsxs)("div", {
                            className: "iv-tpl__header",
                            children: [(0, l.jsx)("span", {
                                className: "iv-tpl__eyebrow",
                                children: "Our Collection"
                            }), (0, l.jsx)("h2", {
                                className: "iv-tpl__title iv-font-display",
                                children: "Invitation Demos"
                            }), (0, l.jsx)("p", {
                                className: "iv-tpl__subtitle",
                                children: "Handcrafted with cultural authenticity and smooth animations."
                            })]
                        }), (0, l.jsx)("div", {
                            className: "iv-tpl__grid",
                            children: r.map(e => (0, l.jsx)(a, {
                                template: e
                            }, e.name))
                        })]
                    })
                })
            }
        },
        59184: (e, s, t) => {
            t.r(s), t.d(s, {
                default: () => u
            });
            var l = t(95155),
                i = t(12115);
            let r = ["/assets/stories/reel-3.mp4", "/assets/stories/reel-7.mp4", "/assets/stories/reel-1.mp4", "/assets/stories/reel-5.mp4"],
                n = ["/assets/stories/reel-6.mp4", "/assets/stories/reel-2.mp4", "/assets/stories/reel-4.mp4", "/assets/stories/reel-7.mp4"],
                a = [...r, ...r],
                o = [...n, ...n];

            function c(e) {
                let {
                    src: s,
                    onOpen: t,
                    timeOffset: r
                } = e, n = (0, i.useRef)(null), a = (0, i.useRef)(null), [o, c] = (0, i.useState)(!1), [d, u] = (0, i.useState)(!1), m = (0, i.useRef)(!1);
                return (0, i.useEffect)(() => {
                    let e = a.current;
                    if (!e) return;
                    let s = new IntersectionObserver(e => {
                        let [s] = e;
                        c(s.isIntersecting), s.isIntersecting && u(!0)
                    }, {
                        threshold: .3,
                        rootMargin: "300px 0px"
                    });
                    return s.observe(e), () => s.disconnect()
                }, []), (0, i.useEffect)(() => {
                    let e = n.current;
                    if (e) {
                        if (!m.current) {
                            let s = () => {
                                e.duration && isFinite(e.duration) && (e.currentTime = e.duration * r, m.current = !0)
                            };
                            e.readyState >= 1 ? s() : e.addEventListener("loadedmetadata", s, {
                                once: !0
                            })
                        }
                        o ? e.play().catch(() => {}) : e.pause()
                    }
                }, [o, r]), (0, l.jsx)("div", {
                    className: "iv-reels__phone",
                    ref: a,
                    onClick: () => t(s),
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: e => {
                        ("Enter" === e.key || " " === e.key) && t(s)
                    },
                    children: (0, l.jsxs)("div", {
                        className: "iv-reels__screen",
                        children: [(0, l.jsx)("video", {
                            ref: n,
                            src: d ? s : void 0,
                            poster: s.replace(".mp4", "-poster.webp"),
                            className: "iv-reels__video",
                            autoPlay: !0,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            preload: "none"
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__play-hint",
                            children: (0, l.jsx)("svg", {
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "currentColor",
                                children: (0, l.jsx)("polygon", {
                                    points: "8 5 20 12 8 19 8 5"
                                })
                            })
                        })]
                    })
                })
            }

            function d(e) {
                let {
                    src: s,
                    onClose: t
                } = e, r = (0, i.useRef)(null);
                return (0, i.useEffect)(() => {
                    let e = e => {
                        "Escape" === e.key && t()
                    };
                    return document.addEventListener("keydown", e), document.body.style.overflow = "hidden", () => {
                        document.removeEventListener("keydown", e), document.body.style.overflow = ""
                    }
                }, [t]), (0, l.jsx)("div", {
                    className: "iv-reels__lightbox",
                    onClick: t,
                    children: (0, l.jsxs)("div", {
                        className: "iv-reels__lightbox-content",
                        onClick: e => e.stopPropagation(),
                        children: [(0, l.jsx)("button", {
                            className: "iv-reels__lightbox-close",
                            onClick: t,
                            "aria-label": "Close",
                            children: (0, l.jsxs)("svg", {
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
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
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__lightbox-phone",
                            children: (0, l.jsx)("video", {
                                ref: r,
                                src: s,
                                className: "iv-reels__lightbox-video",
                                autoPlay: !0,
                                playsInline: !0,
                                loop: !0,
                                controls: !0
                            })
                        })]
                    })
                })
            }

            function u() {
                let [e, s] = (0, i.useState)(null), t = (0, i.useRef)(null), [r, n] = (0, i.useState)(!1), u = (0, i.useCallback)(e => {
                    s(e)
                }, []), m = (0, i.useCallback)(() => {
                    s(null)
                }, []);
                return (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsxs)("section", {
                        className: "iv-reels ".concat(r ? "iv-reels--paused" : ""),
                        id: "client-reels",
                        ref: t,
                        onMouseEnter: () => n(!0),
                        onMouseLeave: () => n(!1),
                        children: [(0, l.jsxs)("div", {
                            className: "iv-reels__header",
                            children: [(0, l.jsx)("span", {
                                className: "iv-reels__eyebrow iv-font-script",
                                children: "Real Celebrations"
                            }), (0, l.jsx)("h2", {
                                className: "iv-reels__title iv-font-display",
                                children: "Love Stories We Brought to Life"
                            }), (0, l.jsx)("p", {
                                className: "iv-reels__subtitle",
                                children: "Watch how our couples shared their special day"
                            })]
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__lane iv-reels__lane--a",
                            children: (0, l.jsx)("div", {
                                className: "iv-reels__track",
                                children: a.map((e, s) => (0, l.jsx)(c, {
                                    src: e,
                                    onOpen: u,
                                    timeOffset: .13 * s % 1
                                }, "a-".concat(s)))
                            })
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__lane iv-reels__lane--b",
                            children: (0, l.jsx)("div", {
                                className: "iv-reels__track",
                                children: o.map((e, s) => (0, l.jsx)(c, {
                                    src: e,
                                    onOpen: u,
                                    timeOffset: (.13 * s + .37) % 1
                                }, "b-".concat(s)))
                            })
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__cta",
                            children: (0, l.jsxs)("a", {
                                href: "https://www.instagram.com/myshaadilink",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "iv-reels__ig-btn",
                                children: [(0, l.jsx)("svg", {
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    className: "iv-reels__ig-icon",
                                    children: (0, l.jsx)("path", {
                                        d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
                                    })
                                }), "Follow our journal on Instagram"]
                            })
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__fade iv-reels__fade--left"
                        }), (0, l.jsx)("div", {
                            className: "iv-reels__fade iv-reels__fade--right"
                        })]
                    }), e && (0, l.jsx)(d, {
                        src: e,
                        onClose: m
                    })]
                })
            }
        }
    }
]);