// User request: Update Wedding Event Slideshow to preserve carousel behavior and controls while adding an editable ornate invitation-frame design mode inspired by the provided reference border.
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment,
} from "react/jsx-runtime";
import * as React from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { useInView } from "framer-motion";
const defaultSlides = [
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
      alt: "Wedding slide 1",
    },
    alt: "Couple portrait moment",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
      alt: "Wedding slide 2",
    },
    alt: "Ceremony flowers and details",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
      alt: "Wedding slide 3",
    },
    alt: "Reception table styling",
  },
];
const defaultEventSlides = [
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
      alt: "Haldi ceremony event photo",
    },
    title: "Haldi Ceremony",
    date: "15 December 2026",
    time: "10:00 AM",
    venue: "Prem Ratan Marriage Palace & Resort",
    description:
      "Join us as we celebrate this beautiful occasion with love and blessings.",
    alt: "Wedding event photo",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
      alt: "Mehendi night event photo",
    },
    title: "Mehendi Night",
    date: "15 December 2026",
    time: "7:00 PM",
    venue: "Prem Ratan Marriage Palace & Resort",
    description:
      "An evening of mehendi artistry, music, and family celebration.",
    alt: "Wedding event photo",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
      alt: "Sangeet evening event photo",
    },
    title: "Sangeet Evening",
    date: "16 December 2026",
    time: "8:00 PM",
    venue: "Prem Ratan Marriage Palace & Resort",
    description:
      "Dance, songs, and joy with both families before the wedding day.",
    alt: "Wedding event photo",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
      alt: "Wedding ceremony event photo",
    },
    title: "Wedding Ceremony",
    date: "17 December 2026",
    time: "11:30 AM",
    venue: "Prem Ratan Marriage Palace & Resort",
    description:
      "Witness our sacred vows and wedding rituals in the presence of loved ones.",
    alt: "Wedding event photo",
  },
  {
    image: {
      src: "/templates/design-4/framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
      alt: "Reception dinner event photo",
    },
    title: "Reception Dinner",
    date: "17 December 2026",
    time: "7:30 PM",
    venue: "Prem Ratan Marriage Palace & Resort",
    description:
      "Celebrate the newlyweds with dinner, blessings, and heartfelt toasts.",
    alt: "Wedding event photo",
  },
];
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */ export default function WeddingEventSlideshow(props) {
  const {
    coupleNames,
    date,
    time,
    venue,
    ctaLabel,
    ctaLink,
    slides = defaultSlides,
    eventSlides = defaultEventSlides,
    imageFit = "contain",
    accentColor,
    textColor,
    cardBackground,
    cornerRadius,
    shadowStrength,
    ornateFrame,
    frameImage = {
      src: "/templates/design-4/framerusercontent.com/images/mc7zsDkP9GHXM4ogYW6scgXeWk.webp?width=1872&height=3344&kb=695",
      alt: "Decorative wedding frame",
    },
    frameOpacity,
    frameAccent,
    frameGold,
    frameRed,
    headingFont,
    detailFont,
    buttonFont,
    style,
  } = props;
  const isStatic = useIsStaticRenderer();
  const rootRef = React.useRef(null);
  const inView = useInView(rootRef, { amount: 0.25, once: false });
  const [isEntered, setIsEntered] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = React.useState(false);
  const [trackIndex, setTrackIndex] = React.useState(1);
  const [isPointerDown, setIsPointerDown] = React.useState(false);
  const [dragDelta, setDragDelta] = React.useState(0);
  const pointerStartX = React.useRef(0);
  const normalizedSlides = React.useMemo(() => {
    if (eventSlides && eventSlides.length > 0) return eventSlides;
    if (slides && slides.length > 0) {
      return slides.map((slide, index) => ({
        image: slide.image,
        title: `Event ${index + 1}`,
        date,
        time,
        venue,
        description: "",
        alt: slide.alt,
      }));
    }
    return defaultEventSlides;
  }, [eventSlides, slides, date, time, venue]);
  const slideCount = normalizedSlides.length;
  const realIndex = React.useMemo(() => {
    if (slideCount <= 1) return 0;
    return ((trackIndex % slideCount) + slideCount) % slideCount;
  }, [trackIndex, slideCount]);
  const currentSlide = normalizedSlides[realIndex] || defaultEventSlides[0];
  const shouldPause =
    isHovered || isFocusedWithin || !inView || isStatic || slideCount <= 1;
  const currentImage =
    currentSlide?.image || defaultEventSlides[0]?.image || {};
  React.useEffect(() => {
    if (inView) React.startTransition(() => setIsEntered(true));
  }, [inView]);
  const goToNext = React.useCallback(
    () => React.startTransition(() => setTrackIndex((prev) => prev + 1)),
    []
  );
  const goToPrev = React.useCallback(
    () => React.startTransition(() => setTrackIndex((prev) => prev - 1)),
    []
  );
  const goToDot = React.useCallback(
    (index) => React.startTransition(() => setTrackIndex(index)),
    []
  );
  React.useEffect(() => {
    if (shouldPause || typeof window === "undefined") return;
    const id = window.setInterval(() => goToNext(), 5e3);
    return () => window.clearInterval(id);
  }, [goToNext, shouldPause]);
  const onPointerDown = React.useCallback((event) => {
    pointerStartX.current = event.clientX;
    React.startTransition(() => {
      setIsPointerDown(true);
      setDragDelta(0);
    });
  }, []);
  const onPointerMove = React.useCallback(
    (event) => {
      if (!isPointerDown) return;
      React.startTransition(() =>
        setDragDelta(event.clientX - pointerStartX.current)
      );
    },
    [isPointerDown]
  );
  const onPointerEnd = React.useCallback(() => {
    if (!isPointerDown) return;
    if (dragDelta <= -50) goToNext();
    else if (dragDelta >= 50) goToPrev();
    React.startTransition(() => {
      setIsPointerDown(false);
      setDragDelta(0);
    });
  }, [dragDelta, goToNext, goToPrev, isPointerDown]);
  const responsivePadding = React.useMemo(
    () => (ornateFrame ? "clamp(14px, 2.2vw, 28px)" : "clamp(24px, 3vw, 40px)"),
    [ornateFrame]
  );
  const computedShadow = React.useMemo(
    () =>
      `0 12px 40px rgba(45, 28, 10, ${Math.max(
        0.05,
        Math.min(0.2, shadowStrength / 100)
      )})`,
    [shadowStrength]
  );
  return /*#__PURE__*/ _jsxs("div", {
    ref: rootRef,
    tabIndex: 0,
    onKeyDown: (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPrev();
      }
    },
    onMouseEnter: () => React.startTransition(() => setIsHovered(true)),
    onMouseLeave: () => React.startTransition(() => setIsHovered(false)),
    onFocusCapture: () => React.startTransition(() => setIsFocusedWithin(true)),
    onBlurCapture: (event) => {
      const next = event.relatedTarget;
      if (!event.currentTarget.contains(next))
        React.startTransition(() => setIsFocusedWithin(false));
    },
    style: {
      position: "relative",
      width: "100%",
      maxWidth: 1200,
      margin: "0 auto",
      background: cardBackground,
      borderRadius: cornerRadius,
      boxShadow: computedShadow,
      padding: responsivePadding,
      color: textColor,
      outline: "none",
      overflow: "hidden",
      opacity: isEntered || isStatic ? 1 : 0,
      transform: isEntered || isStatic ? "translateY(0px)" : "translateY(18px)",
      transition: "opacity 500ms ease, transform 500ms ease",
      ...style,
    },
    children: [
      ornateFrame &&
        /*#__PURE__*/ _jsxs(_Fragment, {
          children: [
            /*#__PURE__*/ _jsx("div", {
              style: {
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${frameImage?.src || ""})`,
                backgroundSize: "cover",
                backgroundPosition: "center top",
                opacity: frameOpacity,
                pointerEvents: "none",
              },
            }),
            /*#__PURE__*/ _jsx("div", {
              style: {
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,252,247,0.92))",
                pointerEvents: "none",
              },
            }),
          ],
        }),
      /*#__PURE__*/ _jsx("style", {
        children: `
                .wedding-arrow-btn:focus-visible,.wedding-dot-btn:focus-visible,.wedding-cta-btn:focus-visible{outline:2px solid ${accentColor};outline-offset:3px}
                .wedding-cta-btn:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,0,0,0.16)}
                .wedding-event-grid{display:grid;grid-template-columns:minmax(260px,0.82fr) minmax(0,1fr);gap:clamp(16px,2.5vw,32px);align-items:start}
                @media (max-width:760px){.wedding-event-grid{grid-template-columns:1fr}}
                .wedding-fade{animation:weddingFade 500ms ease}
                .wedding-fade-up{animation:weddingFadeUp 500ms ease}
                @keyframes weddingFade{from{opacity:.1}to{opacity:1}}
                @keyframes weddingFadeUp{from{opacity:.1;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
                @media (hover:hover) and (pointer:fine){
                    .wedding-photo-shell:hover .wedding-photo{transform:scale(1.035)}
                }
            `,
      }),
      /*#__PURE__*/ _jsxs("div", {
        style: {
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 20,
          borderRadius: ornateFrame ? Math.max(16, cornerRadius - 8) : 0,
          padding: ornateFrame ? "clamp(14px,2.2vw,28px)" : 0,
          background: ornateFrame
            ? "linear-gradient(180deg, rgba(255,255,255,0.94), rgba(255,250,242,0.94)), radial-gradient(circle at 18% 0%, rgba(215,162,42,0.09), transparent 40%), radial-gradient(circle at 83% 100%, rgba(7,95,203,0.08), transparent 35%)"
            : "transparent",
          border: ornateFrame ? `2px solid ${frameAccent}` : "none",
          boxShadow: ornateFrame
            ? `inset 0 0 0 4px ${frameGold}, inset 0 0 0 6px ${frameRed}`
            : "none",
        },
        children: [
          ornateFrame &&
            /*#__PURE__*/ _jsxs(_Fragment, {
              children: [
                /*#__PURE__*/ _jsx(CornerOrnament, {
                  color: frameGold,
                  dot: frameRed,
                  style: { top: 8, left: 8 },
                }),
                /*#__PURE__*/ _jsx(CornerOrnament, {
                  color: frameAccent,
                  dot: frameRed,
                  style: { top: 8, right: 8, transform: "rotate(90deg)" },
                }),
                /*#__PURE__*/ _jsx(CornerOrnament, {
                  color: frameAccent,
                  dot: frameRed,
                  style: { bottom: 8, left: 8, transform: "rotate(-90deg)" },
                }),
                /*#__PURE__*/ _jsx(CornerOrnament, {
                  color: frameGold,
                  dot: frameRed,
                  style: { bottom: 8, right: 8, transform: "rotate(180deg)" },
                }),
              ],
            }),
          /*#__PURE__*/ _jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 10 },
            children: [
              /*#__PURE__*/ _jsx("span", {
                style: {
                  color: ornateFrame ? frameAccent : accentColor,
                  opacity: 0.9,
                  fontSize: detailFont?.fontSize ?? "15px",
                  lineHeight: detailFont?.lineHeight ?? "1.3em",
                  letterSpacing: detailFont?.letterSpacing ?? "-0.01em",
                  fontWeight: detailFont?.fontWeight,
                  fontStyle: detailFont?.fontStyle,
                  fontFamily: detailFont?.fontFamily,
                },
                children: coupleNames,
              }),
              /*#__PURE__*/ _jsxs("div", {
                className: "wedding-event-grid",
                children: [
                  /*#__PURE__*/ _jsxs("div", {
                    role: "region",
                    "aria-label": "Wedding image slideshow",
                    onPointerDown: onPointerDown,
                    onPointerMove: onPointerMove,
                    onPointerUp: onPointerEnd,
                    onPointerCancel: onPointerEnd,
                    className: "wedding-photo-shell",
                    style: {
                      position: "relative",
                      width: "100%",
                      borderRadius: 20,
                      overflow: "hidden",
                      touchAction: "pan-y",
                      background: "#F5F5F5",
                      padding: 12,
                      border: ornateFrame
                        ? `2px solid ${frameAccent}`
                        : "1px solid rgba(0,0,0,0.08)",
                      boxShadow: ornateFrame
                        ? `inset 0 0 0 2px ${frameGold}, inset 0 0 0 4px rgba(255,255,255,0.92), 0 8px 18px rgba(0,0,0,0.08)`
                        : "0 8px 18px rgba(0,0,0,0.08)",
                    },
                    children: [
                      /*#__PURE__*/ _jsx(
                        "div",
                        {
                          className: "wedding-fade",
                          style: {
                            aspectRatio: "4 / 5",
                            width: "100%",
                            borderRadius: 14,
                            overflow: "hidden",
                            background: "rgba(255,255,255,0.8)",
                          },
                          children: /*#__PURE__*/ _jsx("img", {
                            ...currentImage,
                            alt:
                              currentSlide?.alt ||
                              currentSlide?.image?.alt ||
                              "Wedding event photo",
                            loading: "lazy",
                            className: "wedding-photo",
                            style: {
                              width: "100%",
                              height: "100%",
                              objectFit: imageFit || "contain",
                              display: "block",
                              transition: "transform 350ms ease",
                            },
                          }),
                        },
                        `image-${realIndex}`
                      ),
                      /*#__PURE__*/ _jsxs("div", {
                        style: {
                          position: "absolute",
                          inset: "auto 16px 16px 16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          pointerEvents: "none",
                        },
                        children: [
                          /*#__PURE__*/ _jsxs("div", {
                            style: {
                              display: "flex",
                              gap: 10,
                              pointerEvents: "auto",
                            },
                            children: [
                              /*#__PURE__*/ _jsx("button", {
                                type: "button",
                                className: "wedding-arrow-btn",
                                "aria-label": "Previous slide",
                                onClick: goToPrev,
                                style: arrowButtonStyle(
                                  ornateFrame ? frameAccent : accentColor,
                                  cardBackground
                                ),
                                children: "â€¹",
                              }),
                              /*#__PURE__*/ _jsx("button", {
                                type: "button",
                                className: "wedding-arrow-btn",
                                "aria-label": "Next slide",
                                onClick: goToNext,
                                style: arrowButtonStyle(
                                  ornateFrame ? frameAccent : accentColor,
                                  cardBackground
                                ),
                                children: "â€º",
                              }),
                            ],
                          }),
                          /*#__PURE__*/ _jsx("div", {
                            style: {
                              display: "flex",
                              gap: 8,
                              pointerEvents: "auto",
                            },
                            children: normalizedSlides.map((_, dotIndex) => {
                              const isActive = dotIndex === realIndex;
                              return /*#__PURE__*/ _jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "wedding-dot-btn",
                                  "aria-label": `Go to slide ${dotIndex + 1}`,
                                  onClick: () => goToDot(dotIndex),
                                  style: {
                                    width: isActive ? 18 : 10,
                                    height: 10,
                                    borderRadius: 999,
                                    border: "none",
                                    cursor: "pointer",
                                    background: isActive
                                      ? ornateFrame
                                        ? frameRed
                                        : accentColor
                                      : "rgba(255,255,255,0.75)",
                                    transition: "all 300ms ease",
                                    padding: 0,
                                  },
                                },
                                dotIndex
                              );
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /*#__PURE__*/ _jsxs(
                    "div",
                    {
                      className: "wedding-fade-up",
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      },
                      children: [
                        /*#__PURE__*/ _jsx("h2", {
                          style: {
                            margin: 0,
                            fontSize:
                              headingFont?.fontSize ?? "clamp(28px,4.5vw,56px)",
                            lineHeight: headingFont?.lineHeight ?? "1em",
                            letterSpacing:
                              headingFont?.letterSpacing ?? "-0.03em",
                            fontWeight: headingFont?.fontWeight,
                            fontStyle: headingFont?.fontStyle,
                            fontFamily: headingFont?.fontFamily,
                            color: textColor,
                            textAlign: headingFont?.textAlign,
                          },
                          children: currentSlide?.title || "Wedding Event",
                        }),
                        /*#__PURE__*/ _jsx("div", {
                          style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "12px 18px",
                            alignItems: "center",
                          },
                          children: [
                            {
                              label: currentSlide?.date || date,
                              icon: "calendar",
                            },
                            {
                              label: currentSlide?.time || time,
                              icon: "clock",
                            },
                            {
                              label: currentSlide?.venue || venue,
                              icon: "pin",
                            },
                          ].map((item, idx) =>
                            /*#__PURE__*/ _jsxs(
                              "div",
                              {
                                style: {
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 8,
                                  color: textColor,
                                  opacity: 0.9,
                                },
                                children: [
                                  /*#__PURE__*/ _jsx("span", {
                                    "aria-hidden": true,
                                    style: {
                                      display: "inline-flex",
                                      color: ornateFrame
                                        ? frameAccent
                                        : accentColor,
                                    },
                                    children: /*#__PURE__*/ _jsx(InlineIcon, {
                                      type: item.icon,
                                    }),
                                  }),
                                  /*#__PURE__*/ _jsx("span", {
                                    style: {
                                      fontSize: detailFont?.fontSize ?? "15px",
                                      lineHeight:
                                        detailFont?.lineHeight ?? "1.3em",
                                      letterSpacing:
                                        detailFont?.letterSpacing ?? "-0.01em",
                                      fontWeight: detailFont?.fontWeight,
                                      fontStyle: detailFont?.fontStyle,
                                      fontFamily: detailFont?.fontFamily,
                                      textAlign: detailFont?.textAlign,
                                    },
                                    children: item.label,
                                  }),
                                ],
                              },
                              `${item.icon}-${idx}`
                            )
                          ),
                        }),
                        currentSlide?.description
                          ? /*#__PURE__*/ _jsx("p", {
                              style: {
                                margin: 0,
                                color: textColor,
                                opacity: 0.85,
                                fontSize: detailFont?.fontSize ?? "15px",
                                lineHeight: detailFont?.lineHeight ?? "1.3em",
                                letterSpacing:
                                  detailFont?.letterSpacing ?? "-0.01em",
                                fontWeight: detailFont?.fontWeight,
                                fontStyle: detailFont?.fontStyle,
                                fontFamily: detailFont?.fontFamily,
                                textAlign: detailFont?.textAlign,
                              },
                              children: currentSlide.description,
                            })
                          : null,
                        /*#__PURE__*/ _jsx("div", {
                          style: {
                            display: "flex",
                            justifyContent: "flex-start",
                            marginTop: 6,
                          },
                          children: /*#__PURE__*/ _jsx("a", {
                            className: "wedding-cta-btn",
                            href: ctaLink,
                            style: {
                              minHeight: 44,
                              minWidth: 44,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "12px 20px",
                              borderRadius: 999,
                              textDecoration: "none",
                              background: ornateFrame ? frameRed : accentColor,
                              color: "#FFFFFF",
                              border: ornateFrame
                                ? `1px solid ${frameGold}`
                                : "none",
                              fontSize: buttonFont?.fontSize ?? "14px",
                              lineHeight: buttonFont?.lineHeight ?? "1em",
                              letterSpacing:
                                buttonFont?.letterSpacing ?? "-0.01em",
                              fontWeight: buttonFont?.fontWeight,
                              fontStyle: buttonFont?.fontStyle,
                              fontFamily: buttonFont?.fontFamily,
                              textAlign: buttonFont?.textAlign,
                              transition:
                                "transform 220ms ease, box-shadow 220ms ease",
                            },
                            children: ctaLabel,
                          }),
                        }),
                      ],
                    },
                    `content-${realIndex}`
                  ),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function CornerOrnament(props) {
  return /*#__PURE__*/ _jsxs("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      width: 26,
      height: 26,
      pointerEvents: "none",
      ...props.style,
    },
    children: [
      /*#__PURE__*/ _jsx("path", {
        d: "M3 12C8 12 12 8 12 3C12 8 16 12 21 12C16 12 12 16 12 21C12 16 8 12 3 12Z",
        fill: props.color,
      }),
      /*#__PURE__*/ _jsx("circle", {
        cx: "12",
        cy: "12",
        r: "2",
        fill: props.dot,
      }),
    ],
  });
}
function InlineIcon({ type }) {
  if (type === "calendar")
    return /*#__PURE__*/ _jsxs("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      children: [
        /*#__PURE__*/ _jsx("rect", {
          x: "3",
          y: "5",
          width: "18",
          height: "16",
          rx: "3",
          stroke: "currentColor",
          strokeWidth: "1.8",
        }),
        /*#__PURE__*/ _jsx("path", {
          d: "M8 3V7M16 3V7M3 10H21",
          stroke: "currentColor",
          strokeWidth: "1.8",
        }),
      ],
    });
  if (type === "clock")
    return /*#__PURE__*/ _jsxs("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      children: [
        /*#__PURE__*/ _jsx("circle", {
          cx: "12",
          cy: "12",
          r: "9",
          stroke: "currentColor",
          strokeWidth: "1.8",
        }),
        /*#__PURE__*/ _jsx("path", {
          d: "M12 7V12L15.5 14",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
        }),
      ],
    });
  return /*#__PURE__*/ _jsxs("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: [
      /*#__PURE__*/ _jsx("path", {
        d: "M12 21C12 21 19 14.5 19 9.8C19 6.1 15.9 3 12 3C8.1 3 5 6.1 5 9.8C5 14.5 12 21 12 21Z",
        stroke: "currentColor",
        strokeWidth: "1.8",
      }),
      /*#__PURE__*/ _jsx("circle", {
        cx: "12",
        cy: "10",
        r: "2.5",
        stroke: "currentColor",
        strokeWidth: "1.8",
      }),
    ],
  });
}
function arrowButtonStyle(accentColor, cardBackground) {
  return {
    minWidth: 44,
    minHeight: 44,
    borderRadius: 999,
    border: "none",
    cursor: "pointer",
    background: "rgba(255,255,255,0.88)",
    color: accentColor,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    lineHeight: 1,
    boxShadow: `0 3px 12px rgba(0,0,0,0.12), inset 0 0 0 1px ${cardBackground}`,
    padding: 0,
  };
}
WeddingEventSlideshow.displayName = "Wedding Event Slideshow";
addPropertyControls(WeddingEventSlideshow, {
  coupleNames: {
    type: ControlType.String,
    title: "Couple",
    defaultValue: "Amelia & Noah",
  },
  date: {
    type: ControlType.String,
    title: "Date",
    defaultValue: "Saturday, 21 June 2026",
  },
  time: { type: ControlType.String, title: "Time", defaultValue: "4:30 PM" },
  venue: {
    type: ControlType.String,
    title: "Venue",
    defaultValue: "The Glass Garden, Sonoma",
  },
  ctaLabel: {
    type: ControlType.String,
    title: "CTA Label",
    defaultValue: "Open Invite",
  },
  ctaLink: {
    type: ControlType.Link,
    title: "CTA Link",
    defaultValue: "https://example.com",
  },
  slides: {
    type: ControlType.Array,
    title: "Images",
    control: {
      type: ControlType.Object,
      controls: {
        image: { type: ControlType.ResponsiveImage, title: "Image" },
        alt: {
          type: ControlType.String,
          title: "Alt",
          defaultValue: "Wedding slide",
        },
      },
    },
    defaultValue: defaultSlides,
    maxCount: 10,
  },
  eventSlides: {
    type: ControlType.Array,
    title: "Event Slides",
    control: {
      type: ControlType.Object,
      controls: {
        image: { type: ControlType.ResponsiveImage, title: "Event Photo" },
        title: {
          type: ControlType.String,
          title: "Event Title",
          defaultValue: "Haldi Ceremony",
        },
        date: {
          type: ControlType.String,
          title: "Event Date",
          defaultValue: "15 December 2026",
        },
        time: {
          type: ControlType.String,
          title: "Event Time",
          defaultValue: "10:00 AM",
        },
        venue: {
          type: ControlType.String,
          title: "Event Venue",
          defaultValue: "Prem Ratan Marriage Palace & Resort",
        },
        description: {
          type: ControlType.String,
          title: "Description",
          defaultValue:
            "Join us as we celebrate this beautiful occasion with love and blessings.",
          displayTextArea: true,
        },
        alt: {
          type: ControlType.String,
          title: "Alt Text",
          defaultValue: "Wedding event photo",
        },
      },
    },
    defaultValue: defaultEventSlides,
  },
  imageFit: {
    type: ControlType.Enum,
    title: "Image Fit",
    options: ["contain", "cover"],
    defaultValue: "contain",
  },
  ornateFrame: {
    type: ControlType.Boolean,
    title: "Ornate Frame",
    defaultValue: true,
    enabledTitle: "On",
    disabledTitle: "Off",
  },
  frameImage: { type: ControlType.ResponsiveImage, title: "Frame Image" },
  frameOpacity: {
    type: ControlType.Number,
    title: "Frame Opacity",
    min: 0,
    max: 1,
    step: 0.05,
    defaultValue: 0.26,
  },
  frameAccent: {
    type: ControlType.Color,
    title: "Frame Blue",
    defaultValue: "#075FCB",
  },
  frameGold: {
    type: ControlType.Color,
    title: "Frame Gold",
    defaultValue: "#D7A22A",
  },
  frameRed: {
    type: ControlType.Color,
    title: "Frame Red",
    defaultValue: "#B72222",
  },
  accentColor: {
    type: ControlType.Color,
    title: "Accent",
    defaultValue: "#075FCB",
  },
  textColor: {
    type: ControlType.Color,
    title: "Text",
    defaultValue: "#000000",
  },
  cardBackground: {
    type: ControlType.Color,
    title: "Card BG",
    defaultValue: "#FFFCF5",
  },
  cornerRadius: {
    type: ControlType.Number,
    title: "Radius",
    min: 12,
    max: 40,
    step: 1,
    defaultValue: 24,
  },
  shadowStrength: {
    type: ControlType.Number,
    title: "Shadow",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 45,
  },
  headingFont: {
    type: ControlType.Font,
    title: "Heading Font",
    defaultValue: {
      fontSize: "56px",
      variant: "Bold",
      letterSpacing: "-0.04em",
      lineHeight: "1em",
    },
    controls: "extended",
    defaultFontType: "sans-serif",
  },
  detailFont: {
    type: ControlType.Font,
    title: "Detail Font",
    defaultValue: {
      fontSize: "15px",
      variant: "Medium",
      letterSpacing: "-0.01em",
      lineHeight: "1.3em",
    },
    controls: "extended",
    defaultFontType: "sans-serif",
  },
  buttonFont: {
    type: ControlType.Font,
    title: "Button Font",
    defaultValue: {
      variant: "Semibold",
      fontSize: "14px",
      letterSpacing: "-0.01em",
      lineHeight: "1em",
    },
    controls: "extended",
    defaultFontType: "sans-serif",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "WeddingEventSlideshow",
      slots: [],
      annotations: {
        framerContractVersion: "1",
        framerSupportedLayoutWidth: "any-prefer-fixed",
        framerSupportedLayoutHeight: "auto",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./WeddingEventSlideshow.map

