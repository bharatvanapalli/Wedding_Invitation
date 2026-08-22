(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7177], {
        4853: (e, t) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var n in t) Object.defineProperty(e, n, {
                    enumerable: !0,
                    get: t[n]
                })
            }(t, {
                cancelIdleCallback: function() {
                    return r
                },
                requestIdleCallback: function() {
                    return n
                }
            });
            let n = "undefined" != typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e) {
                    let t = Date.now();
                    return self.setTimeout(function() {
                        e({
                            didTimeout: !1,
                            timeRemaining: function() {
                                return Math.max(0, 50 - (Date.now() - t))
                            }
                        })
                    }, 1)
                },
                r = "undefined" != typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
                    return clearTimeout(e)
                };
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        13673: () => {},
        13833: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => l
            });
            var r = n(12115),
                a = n(20063);
            let i = "phc_BwHmsMyhWttfqrBruyaacNTALWfiyvhHnPm3LAejKQJS",
                s = !1,
                o = null;
            async function u() {
                if (s || !i) return;
                let {
                    default: e
                } = await n.e(8229).then(n.bind(n, 26614));
                o = e, e.init(i, {
                    api_host: "https://us.i.posthog.com",
                    ui_host: "https://us.posthog.com",
                    enable_recording_console_log: !1,
                    session_recording: {
                        maskAllInputs: !0,
                        maskTextSelector: ".rr-block"
                    },
                    autocapture: !0,
                    capture_pageview: !0,
                    capture_pageleave: !0,
                    enable_heatmaps: !0,
                    loaded: e => {},
                    before_send: e => {
                        var t;
                        return ((null == e || null == (t = e.properties) ? void 0 : t.$current_url) || "").includes("/dashboard") ? null : e
                    },
                    respect_dnt: !0,
                    persistence: "localStorage+cookie"
                }), s = !0
            }

            function l() {
                let e = (0, a.usePathname)(),
                    t = (0, a.useSearchParams)();
                return (0, r.useEffect)(() => {
                    "undefined" != typeof requestIdleCallback ? requestIdleCallback(() => u(), {
                        timeout: 3e3
                    }) : setTimeout(() => u(), 1e3)
                }, []), (0, r.useEffect)(() => {
                    if (!s || !i || !o || e.startsWith("/dashboard")) return;
                    let n = window.origin + e + (t.toString() ? "?".concat(t.toString()) : "");
                    o.capture("$pageview", {
                        $current_url: n
                    })
                }, [e, t]), null
            }
        },
        20063: (e, t, n) => {
            "use strict";
            var r = n(47260);
            n.o(r, "useParams") && n.d(t, {
                useParams: function() {
                    return r.useParams
                }
            }), n.o(r, "usePathname") && n.d(t, {
                usePathname: function() {
                    return r.usePathname
                }
            }), n.o(r, "useRouter") && n.d(t, {
                useRouter: function() {
                    return r.useRouter
                }
            }), n.o(r, "useSearchParams") && n.d(t, {
                useSearchParams: function() {
                    return r.useSearchParams
                }
            })
        },
        24012: e => {
            e.exports = {
                style: {
                    fontFamily: "'Great Vibes', 'Great Vibes Fallback'",
                    fontWeight: 400,
                    fontStyle: "normal"
                },
                className: "__className_a10525",
                variable: "__variable_a10525"
            }
        },
        41402: (e, t, n) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var n in t) Object.defineProperty(e, n, {
                    enumerable: !0,
                    get: t[n]
                })
            }(t, {
                default: function() {
                    return h
                },
                handleClientScriptLoad: function() {
                    return p
                },
                initScriptLoader: function() {
                    return g
                }
            });
            let r = n(28140),
                a = n(49417),
                i = n(95155),
                s = r._(n(47650)),
                o = a._(n(12115)),
                u = n(82073),
                l = n(94681),
                c = n(4853),
                d = new Map,
                f = new Set,
                m = e => {
                    let {
                        src: t,
                        id: n,
                        onLoad: r = () => {},
                        onReady: a = null,
                        dangerouslySetInnerHTML: i,
                        children: o = "",
                        strategy: u = "afterInteractive",
                        onError: c,
                        stylesheets: m
                    } = e, p = n || t;
                    if (p && f.has(p)) return;
                    if (d.has(t)) {
                        f.add(p), d.get(t).then(r, c);
                        return
                    }
                    let g = () => {
                            a && a(), f.add(p)
                        },
                        _ = document.createElement("script"),
                        h = new Promise((e, t) => {
                            _.addEventListener("load", function(t) {
                                e(), r && r.call(this, t), g()
                            }), _.addEventListener("error", function(e) {
                                t(e)
                            })
                        }).catch(function(e) {
                            c && c(e)
                        });
                    i ? (_.innerHTML = i.__html || "", g()) : o ? (_.textContent = "string" == typeof o ? o : Array.isArray(o) ? o.join("") : "", g()) : t && (_.src = t, d.set(t, h)), (0, l.setAttributesFromProps)(_, e), "worker" === u && _.setAttribute("type", "text/partytown"), _.setAttribute("data-nscript", u), m && (e => {
                        if (s.default.preinit) return e.forEach(e => {
                            s.default.preinit(e, {
                                as: "style"
                            })
                        }); {
                            let t = document.head;
                            e.forEach(e => {
                                let n = document.createElement("link");
                                n.type = "text/css", n.rel = "stylesheet", n.href = e, t.appendChild(n)
                            })
                        }
                    })(m), document.body.appendChild(_)
                };

            function p(e) {
                let {
                    strategy: t = "afterInteractive"
                } = e;
                "lazyOnload" === t ? window.addEventListener("load", () => {
                    (0, c.requestIdleCallback)(() => m(e))
                }) : m(e)
            }

            function g(e) {
                e.forEach(p), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
                    let t = e.id || e.getAttribute("src");
                    f.add(t)
                })
            }

            function _(e) {
                let {
                    id: t,
                    src: n = "",
                    onLoad: r = () => {},
                    onReady: a = null,
                    strategy: l = "afterInteractive",
                    onError: d,
                    stylesheets: p,
                    ...g
                } = e, {
                    updateScripts: _,
                    scripts: h,
                    getIsSsr: y,
                    appDir: v,
                    nonce: b
                } = (0, o.useContext)(u.HeadManagerContext);
                b = g.nonce || b;
                let w = (0, o.useRef)(!1);
                (0, o.useEffect)(() => {
                    let e = t || n;
                    w.current || (a && e && f.has(e) && a(), w.current = !0)
                }, [a, t, n]);
                let S = (0, o.useRef)(!1);
                if ((0, o.useEffect)(() => {
                        if (!S.current) {
                            if ("afterInteractive" === l) m(e);
                            else "lazyOnload" === l && ("complete" === document.readyState ? (0, c.requestIdleCallback)(() => m(e)) : window.addEventListener("load", () => {
                                (0, c.requestIdleCallback)(() => m(e))
                            }));
                            S.current = !0
                        }
                    }, [e, l]), ("beforeInteractive" === l || "worker" === l) && (_ ? (h[l] = (h[l] || []).concat([{
                        id: t,
                        src: n,
                        onLoad: r,
                        onReady: a,
                        onError: d,
                        ...g,
                        nonce: b
                    }]), _(h)) : y && y() ? f.add(t || n) : y && !y() && m({ ...e,
                        nonce: b
                    })), v) {
                    if (p && p.forEach(e => {
                            s.default.preinit(e, {
                                as: "style"
                            })
                        }), "beforeInteractive" === l)
                        if (!n) return g.dangerouslySetInnerHTML && (g.children = g.dangerouslySetInnerHTML.__html, delete g.dangerouslySetInnerHTML), (0, i.jsx)("script", {
                            nonce: b,
                            dangerouslySetInnerHTML: {
                                __html: "(self.__next_s=self.__next_s||[]).push(" + JSON.stringify([0, { ...g,
                                    id: t
                                }]) + ")"
                            }
                        });
                        else return s.default.preload(n, g.integrity ? {
                            as: "script",
                            integrity: g.integrity,
                            nonce: b,
                            crossOrigin: g.crossOrigin
                        } : {
                            as: "script",
                            nonce: b,
                            crossOrigin: g.crossOrigin
                        }), (0, i.jsx)("script", {
                            nonce: b,
                            dangerouslySetInnerHTML: {
                                __html: "(self.__next_s=self.__next_s||[]).push(" + JSON.stringify([n, { ...g,
                                    id: t
                                }]) + ")"
                            }
                        });
                    "afterInteractive" === l && n && s.default.preload(n, g.integrity ? {
                        as: "script",
                        integrity: g.integrity,
                        nonce: b,
                        crossOrigin: g.crossOrigin
                    } : {
                        as: "script",
                        nonce: b,
                        crossOrigin: g.crossOrigin
                    })
                }
                return null
            }
            Object.defineProperty(_, "__nextScript", {
                value: !0
            });
            let h = _;
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        48771: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var r = n(95155),
                a = n(41402),
                i = n.n(a);
            let s = "G-Q3YXSLM76E",
                o = "vu7ueocs0n\n";

            function u() {
                return (0, r.jsxs)(r.Fragment, {
                    children: [s && (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(i(), {
                            src: "https://www.googletagmanager.com/gtag/js?id=".concat(s),
                            strategy: "afterInteractive"
                        }), (0, r.jsx)(i(), {
                            id: "ga4-init",
                            strategy: "afterInteractive",
                            children: "\n              window.dataLayer = window.dataLayer || [];\n              function gtag(){dataLayer.push(arguments);}\n              gtag('js', new Date());\n              gtag('config', '".concat(s, "', {\n                send_page_view: true\n              });\n            ")
                        })]
                    }), o && (0, r.jsx)(i(), {
                        id: "clarity-init",
                        strategy: "afterInteractive",
                        children: '\n            (function(c,l,a,r,i,t,y){\n              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;\n              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n            })(window,document,"clarity","script","'.concat(o, '");\n          ')
                    })]
                })
            }
        },
        67466: e => {
            e.exports = {
                style: {
                    fontFamily: "'Playfair Display', 'Playfair Display Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_8f391a",
                variable: "__variable_8f391a"
            }
        },
        67776: (e, t, n) => {
            Promise.resolve().then(n.t.bind(n, 67466, 23)), Promise.resolve().then(n.t.bind(n, 24012, 23)), Promise.resolve().then(n.t.bind(n, 68224, 23)), Promise.resolve().then(n.t.bind(n, 13673, 23)), Promise.resolve().then(n.bind(n, 13833)), Promise.resolve().then(n.bind(n, 76566)), Promise.resolve().then(n.bind(n, 48771))
        },
        68224: e => {
            e.exports = {
                style: {
                    fontFamily: "'Plus Jakarta Sans', 'Plus Jakarta Sans Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_2392b8",
                variable: "__variable_2392b8"
            }
        },
        76566: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var r = n(12115),
                a = n(20063);
            let i = "/api/analytics/ingest";

            function s(e) {
                0 !== e.length && fetch(i, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        events: e
                    }),
                    keepalive: !0
                }).catch(() => {})
            }

            function o() {
                let e = (0, a.usePathname)(),
                    t = (0, a.useSearchParams)(),
                    n = (0, r.useRef)([]),
                    o = (0, r.useRef)(""),
                    u = (0, r.useRef)(0),
                    l = (0, r.useRef)(Date.now()),
                    c = (0, r.useRef)(new Set),
                    d = (0, r.useRef)(Date.now()),
                    f = (0, r.useRef)([]),
                    m = (0, r.useRef)(!0),
                    p = (0, r.useRef)(null),
                    g = e.startsWith("/dashboard"),
                    [_, h] = (0, r.useState)(!1);
                (0, r.useEffect)(() => {
                    if (g) return;
                    let e = () => h(!0);
                    if ("undefined" != typeof requestIdleCallback) {
                        let t = requestIdleCallback(e, {
                            timeout: 2e3
                        });
                        return () => cancelIdleCallback(t)
                    } {
                        let t = setTimeout(e, 1500);
                        return () => clearTimeout(t)
                    }
                }, [g]);
                let y = (0, r.useCallback)((t, r, a) => {
                        let i = {
                            event_type: t,
                            page_path: e,
                            session_id: o.current,
                            timestamp: Date.now(),
                            ...a
                        };
                        r && (i.payload = r), n.current.push(i), n.current.length >= 20 && s(n.current.splice(0))
                    }, [e]),
                    v = (0, r.useCallback)(() => {
                        0 !== n.current.length && s(n.current.splice(0))
                    }, []);
                return (0, r.useEffect)(() => {
                    if (_ && !g) {
                        let e;
                        return (e = sessionStorage.getItem("_iv_sid")) || (e = "undefined" != typeof crypto && "function" == typeof crypto.randomUUID ? crypto.randomUUID() : "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 11)), sessionStorage.setItem("_iv_sid", e)), o.current = e, p.current = setInterval(v, 5e3), () => {
                            p.current && clearInterval(p.current)
                        }
                    }
                }, [_, g, v]), (0, r.useEffect)(() => {
                    if (!_ || g) return;
                    c.current = new Set, d.current = Date.now(), u.current = 0, l.current = Date.now();
                    let e = function(e) {
                            if (e) {
                                let t = e.get("utm_source"),
                                    n = e.get("utm_medium"),
                                    r = e.get("utm_campaign");
                                t && sessionStorage.setItem("_iv_utm_source", t), n && sessionStorage.setItem("_iv_utm_medium", n), r && sessionStorage.setItem("_iv_utm_campaign", r)
                            }
                            return {
                                utm_source: sessionStorage.getItem("_iv_utm_source") || void 0,
                                utm_medium: sessionStorage.getItem("_iv_utm_medium") || void 0,
                                utm_campaign: sessionStorage.getItem("_iv_utm_campaign") || void 0
                            }
                        }(t),
                        n = function() {
                            if ("undefined" == typeof document || !document.referrer) return;
                            let e = document.referrer.toLowerCase();
                            if (e.includes("instagram.com") || e.includes("l.instagram.com")) return "instagram";
                            if (e.includes("whatsapp") || e.includes("wa.me")) return "whatsapp";
                            if (e.includes("google")) return "google";
                            if (e.includes("facebook") || e.includes("fb.com")) return "facebook";
                            try {
                                return new URL(document.referrer).hostname
                            } catch (e) {
                                return document.referrer.slice(0, 100)
                            }
                        }(),
                        r = {
                            referrer: document.referrer || void 0,
                            utm_source: e.utm_source || n,
                            utm_medium: e.utm_medium,
                            utm_campaign: e.utm_campaign
                        };
                    m.current && (r.device_type = function() {
                        let e = window.innerWidth;
                        return e < 768 ? "mobile" : e <= 1024 ? "tablet" : "desktop"
                    }(), r.browser = function() {
                        let e = navigator.userAgent;
                        return e.includes("Edg/") ? "Edge" : e.includes("Chrome") && !e.includes("Edg/") ? "Chrome" : e.includes("Safari") && !e.includes("Chrome") ? "Safari" : e.includes("Firefox") ? "Firefox" : "Other"
                    }(), r.os = function() {
                        let e = navigator.userAgent;
                        return /android/i.test(e) ? "Android" : /iPad|iPhone|iPod/.test(e) ? "iOS" : /Win/.test(e) ? "Windows" : /Mac/.test(e) ? "Mac" : /Linux/.test(e) ? "Linux" : "Other"
                    }(), m.current = !1), y("pageview", void 0, r)
                }, [_, e, t, g, y]), (0, r.useEffect)(() => {
                    if (!_ || g) return;
                    let e = e => {
                        let t = e.target;
                        if (!t) return;
                        let n = document.documentElement.scrollWidth || 1,
                            r = document.documentElement.scrollHeight || 1,
                            a = (e.pageX / n * 100).toFixed(2),
                            i = (e.pageY / r * 100).toFixed(2);
                        y("click", {
                            x_pct: a,
                            y_pct: i,
                            element_tag: t.tagName,
                            element_id: t.id || void 0,
                            element_class: (t.className || "").toString().slice(0, 100) || void 0,
                            element_text: (t.textContent || "").slice(0, 50) || void 0,
                            viewport_w: window.innerWidth,
                            viewport_h: window.innerHeight
                        });
                        let s = Date.now(),
                            o = e.pageX,
                            u = e.pageY;
                        f.current = f.current.filter(e => s - e.t < 2e3), f.current.push({
                            x: o,
                            y: u,
                            t: s
                        });
                        let l = f.current.filter(e => 30 >= Math.abs(e.x - o) && 30 >= Math.abs(e.y - u));
                        l.length >= 3 && (y("rage_click", {
                            x_pct: a,
                            y_pct: i,
                            element_tag: t.tagName,
                            click_count: l.length
                        }), f.current = [])
                    };
                    return document.addEventListener("click", e, {
                        passive: !0
                    }), () => document.removeEventListener("click", e)
                }, [_, g, y]), (0, r.useEffect)(() => {
                    if (!_ || g) return;
                    let e = () => {
                        let e = document.documentElement.scrollTop || document.body.scrollTop,
                            t = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                        if (t <= 0) return;
                        let n = e / t * 100;
                        for (let e of [25, 50, 75, 100]) n >= e && !c.current.has(e) && (c.current.add(e), y("scroll", {
                            depth: e
                        }))
                    };
                    return window.addEventListener("scroll", e, {
                        passive: !0
                    }), () => window.removeEventListener("scroll", e)
                }, [_, g, y]), (0, r.useEffect)(() => {
                    if (!_ || g) return;
                    let e = () => {
                        "hidden" === document.visibilityState ? u.current += Date.now() - l.current : l.current = Date.now()
                    };
                    return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e)
                }, [_, g]), (0, r.useEffect)(() => {
                    if (!_ || g) return;
                    let e = new Set,
                        t = new IntersectionObserver(t => {
                            for (let n of t) {
                                if (!n.isIntersecting) continue;
                                let t = n.target,
                                    r = t.getAttribute("data-section") || t.id || void 0;
                                !r || e.has(r) || (e.add(r), y("section_visible", {
                                    section_id: r,
                                    time_since_load_ms: Date.now() - d.current
                                }))
                            }
                        }, {
                            threshold: .3
                        });
                    return ("undefined" != typeof requestIdleCallback ? requestIdleCallback : e => setTimeout(e, 100))(() => {
                        document.querySelectorAll("[data-section]").forEach(e => t.observe(e)), document.querySelectorAll("section[id]").forEach(e => t.observe(e))
                    }), () => t.disconnect()
                }, [_, g, e, y]), (0, r.useEffect)(() => {
                    if (g) return;
                    let t = () => {
                        "visible" === document.visibilityState && (u.current += Date.now() - l.current), n.current.push({
                                event_type: "session_end",
                                page_path: e,
                                session_id: o.current,
                                timestamp: Date.now(),
                                payload: {
                                    duration_ms: u.current
                                }
                            }),
                            function(e) {
                                if (0 === e.length) return;
                                let t = new Blob([JSON.stringify({
                                    events: e
                                })], {
                                    type: "application/json"
                                });
                                navigator.sendBeacon(i, t)
                            }(n.current.splice(0))
                    };
                    return window.addEventListener("beforeunload", t), window.addEventListener("pagehide", t), () => {
                        window.removeEventListener("beforeunload", t), window.removeEventListener("pagehide", t)
                    }
                }, [g, e]), null
            }
        }
    },
    e => {
        e.O(0, [7773, 8441, 1255, 7358], () => e(e.s = 67776)), _N_E = e.O()
    }
]);