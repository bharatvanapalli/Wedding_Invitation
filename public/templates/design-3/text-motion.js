(function () {
  "use strict";

  const MOTION_VERSION = "scrolltype-contextual-wedding-details-2026-07-10";

  const EFFECT_PLAN = [
    { effect: 9, match: /we request your gracious presence/i, role: "invitation blessing" },
    { effect: 4, match: /^introducing the$/i, role: "couple intro eyebrow" },
    { effect: 3, match: /^(groom and\s+bride|groom and|bride)$/i, role: "couple intro heading" },
    { effect: 1, match: /^with the divine blessings of$/i, role: "blessing setup" },
    { effect: 1, match: /^smt\. parvathi amma/i, role: "blessing names" },
    { effect: 4, match: /^inviting$/i, role: "inviting title" },
    { effect: 9, match: /we warmly invite you/i, role: "invitation line" },
    { effect: 5, match: /^(son of|daughter of)$/i, role: "parent label" },
    { effect: 1, match: /^smt\. (janani|shalini)/i, role: "parent names" },
    { effect: 9, match: /^(a sacred moment begins here|with flowers, light)/i, role: "sacred mobile insert" },
    { effect: 3, match: /^(counting the days|the grand wedding)$/i, role: "major section title" },
    { effect: 1, match: /^(29th aug|with hearts full|tirupparankundram)/i, role: "ceremony copy" },
    { effect: 4, match: /^(rsvp|location|map)$/i, role: "utility section title" }
  ];

  const STYLE_ID = "scrolltype-contextual-motion-style";
  const TARGET_SELECTOR = [
    "p.framer-text",
    "h1.framer-text",
    "h2.framer-text",
    "h3.framer-text",
    "span.framer-text"
  ].join(",");
  const SAVE_DATE_SECTION_SELECTOR = '.framer-gl2esb[data-framer-name="Functions"]';
  const HERO_NAME_SELECTOR = '.framer-1yxbyms[data-framer-name="Text"]';
  const WEDDING_DETAILS_SELECTOR = '[data-wedding-details]';

  const normalize = (value) =>
    (value || "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const isActuallyVisible = (element) => {
    if (!element || !element.isConnected) return false;

    let node = element;
    while (node && node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden") return false;
      node = node.parentElement;
    }

    const rect = element.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    return true;
  };

  const getEffectForText = (text) => {
    const normalized = normalize(text);
    if (!normalized) return null;
    if (/^w\s*h\s*e\s*r|where our story begins/i.test(normalized)) return null;

    // The Framer save-the-date/event block uses tightly positioned decorative text.
    // Splitting it into words/chars breaks that layout, so keep it native.
    if (/^(save the date|subamuhurtham|reception|venue)$/i.test(normalized)) return null;
    if (/^(on (thursday|friday)|at \d|saravana nakshatram|palani|padmavathi parinayan|near priya pickles|poranki|vijayawada)/i.test(normalized)) return null;

    const plan = EFFECT_PLAN.find((item) => item.match.test(normalized));
    return plan ? { ...plan, text: normalized } : null;
  };

  const injectStyle = () => {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      [data-scrolltype-ready="true"] {
        backface-visibility: hidden;
        transform-style: preserve-3d;
      }

      [data-scrolltype-ready="true"] .word,
      [data-scrolltype-ready="true"] .char {
        display: inline-block !important;
        width: auto !important;
        height: auto !important;
        min-width: 0 !important;
        min-height: 0 !important;
        max-width: none !important;
        max-height: none !important;
        position: relative !important;
        inset: auto !important;
        overflow: visible !important;
        line-height: inherit !important;
        vertical-align: baseline !important;
        backface-visibility: hidden;
        transform-style: preserve-3d;
      }

      [data-scrolltype-ready="true"] .word {
        white-space: nowrap;
      }

      [data-scrolltype-effect="1"] .word {
        will-change: opacity;
      }

      [data-scrolltype-effect="3"] .char,
      [data-scrolltype-effect="4"] .char,
      [data-scrolltype-effect="5"] .char,
      [data-scrolltype-effect="6"] .char,
      [data-scrolltype-effect="9"] .char {
        will-change: transform, opacity, filter;
      }
    `;
    document.head.appendChild(style);
  };

  const splitTextNode = (node, counters) => {
    const value = node.nodeValue || "";
    if (!value.trim()) return;

    const fragment = document.createDocumentFragment();
    const parts = value.match(/\s+|\S+/g) || [];

    parts.forEach((part) => {
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        return;
      }

      const word = document.createElement("span");
      word.className = "word";
      word.style.setProperty("--word-index", counters.word);
      counters.word += 1;

      Array.from(part).forEach((character) => {
        const char = document.createElement("span");
        char.className = "char";
        char.style.setProperty("--char-index", counters.char);
        char.textContent = character;
        counters.char += 1;
        word.appendChild(char);
      });

      fragment.appendChild(word);
    });

    node.parentNode.replaceChild(fragment, node);
  };

  const splitElement = (element) => {
    if (element.dataset.scrolltypeReady === "true") return;

    const counters = { word: 0, char: 0 };
    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (parent.closest(".word,.char,script,style")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => splitTextNode(node, counters));

    element.dataset.scrolltypeReady = "true";
    element.dataset.scrolltypeWords = String(counters.word);
    element.dataset.scrolltypeChars = String(counters.char);
  };

  const findTargets = () => {
    const candidates = Array.from(document.querySelectorAll(TARGET_SELECTOR));

    const rawTargets = candidates
      .map((element) => {
        if (element.closest(SAVE_DATE_SECTION_SELECTOR)) return null;
        if (element.closest(HERO_NAME_SELECTOR)) return null;
        const text = normalize(element.textContent);
        const plan = getEffectForText(text);
        if (!plan) return null;
        return { element, ...plan };
      }).filter(Boolean)
      .filter(({ element }) => isActuallyVisible(element));

    return rawTargets.filter((target) => {
      return !rawTargets.some((other) => {
        if (other === target) return false;
        if (other.text !== target.text || other.effect !== target.effect) return false;
        return other.element.contains(target.element);
      });
    });
  };

  const prep = (element, effect, role) => {
    splitElement(element);
    element.dataset.scrolltypeEffect = String(effect);
    element.dataset.scrolltypeRole = role;
  };

  const effect1 = (element) => {
    const words = element.querySelectorAll(".word");

    gsap.fromTo(
      element,
      { transformOrigin: "0% 50%", rotate: 3 },
      {
        ease: "none",
        rotate: 0,
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "top top",
          scrub: true
        }
      }
    );

    gsap.fromTo(
      words,
      { opacity: 0.1 },
      {
        ease: "none",
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: element,
          start: "top bottom-=20%",
          end: "center top+=20%",
          scrub: true
        }
      }
    );
  };

  const effect3 = (element) => {
    const chars = element.querySelectorAll(".char");
    chars.forEach((char) => gsap.set(char.parentNode, { perspective: 1000 }));

    gsap.fromTo(
      chars,
      { opacity: 0.2, z: -800 },
      {
        ease: "back.out(1.2)",
        opacity: 1,
        z: 0,
        stagger: 0.04,
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  };

  const effect4 = (element) => {
    const chars = element.querySelectorAll(".char");
    chars.forEach((char) => gsap.set(char.parentNode, { perspective: 1000 }));

    gsap.fromTo(
      chars,
      {
        transformOrigin: "50% 0%",
        opacity: 0,
        rotationX: -90,
        z: -200
      },
      {
        ease: "power1",
        opacity: 1,
        rotationX: 0,
        z: 0,
        stagger: 0.05,
        scrollTrigger: {
          trigger: element,
          start: "center bottom",
          end: "bottom top+=20%",
          scrub: true
        }
      }
    );
  };

  const effect5 = (element) => {
    const chars = element.querySelectorAll(".char");
    chars.forEach((char) => gsap.set(char.parentNode, { perspective: 1000 }));

    gsap.fromTo(
      chars,
      {
        transformOrigin: "50% 100%",
        opacity: 0,
        rotationX: 90
      },
      {
        ease: "power4",
        opacity: 1,
        rotationX: 0,
        stagger: { each: 0.03, from: "random" },
        scrollTrigger: {
          trigger: element,
          start: "center bottom",
          end: "bottom top+=20%",
          scrub: true
        }
      }
    );
  };

  const effect6 = (element) => {
    const words = Array.from(element.querySelectorAll(".word"));

    words.forEach((word) => {
      const chars = word.querySelectorAll(".char");
      chars.forEach((char) => gsap.set(char.parentNode, { perspective: 2000 }));

      gsap.fromTo(
        chars,
        {
          opacity: 0,
          y: (position, _, arr) => -40 * Math.abs(position - arr.length / 2),
          z: () => gsap.utils.random(-1500, -600),
          rotationX: () => gsap.utils.random(-500, -200)
        },
        {
          ease: "power1.inOut",
          opacity: 1,
          y: 0,
          z: 0,
          rotationX: 0,
          stagger: { each: 0.06, from: "center" },
          scrollTrigger: {
            trigger: word,
            start: "top bottom",
            end: "top top+=15%",
            scrub: true
          }
        }
      );
    });
  };

  const effect8 = (element) => {
    gsap.fromTo(
      element.querySelectorAll(".char"),
      { transformOrigin: "50% 100%", scaleY: 0 },
      {
        ease: "power3.in",
        opacity: 1,
        scaleY: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: element,
          start: "center center",
          end: "+=500%",
          scrub: true,
          pin: element.parentNode
        }
      }
    );
  };

  const effect9 = (element) => {
    const words = Array.from(element.querySelectorAll(".word"));

    words.forEach((word) => {
      const chars = word.querySelectorAll(".char");
      const total = chars.length;

      gsap.fromTo(
        chars,
        {
          transformOrigin: "50% 100%",
          scale: (position) => {
            const factor =
              position < Math.ceil(total / 2)
                ? position
                : Math.ceil(total / 2) - Math.abs(Math.floor(total / 2) - position) - 1;
            return gsap.utils.mapRange(0, Math.ceil(total / 2), 0.5, 2.1, factor);
          },
          y: (position) => {
            const factor =
              position < Math.ceil(total / 2)
                ? position
                : Math.ceil(total / 2) - Math.abs(Math.floor(total / 2) - position) - 1;
            return gsap.utils.mapRange(0, Math.ceil(total / 2), 0, 60, factor);
          },
          rotation: (position) => {
            const factor =
              position < Math.ceil(total / 2)
                ? position
                : Math.ceil(total / 2) - Math.abs(Math.floor(total / 2) - position) - 1;
            return position < total / 2
              ? gsap.utils.mapRange(0, Math.ceil(total / 2), -4, 0, factor)
              : gsap.utils.mapRange(0, Math.ceil(total / 2), 0, 4, factor);
          },
          filter: "blur(12px) opacity(0)"
        },
        {
          ease: "power2.inOut",
          y: 0,
          rotation: 0,
          scale: 1,
          filter: "blur(0px) opacity(1)",
          stagger: { amount: 0.15, from: "center" },
          scrollTrigger: {
            trigger: word,
            start: "top bottom+=40%",
            end: "top top+=15%",
            scrub: true
          }
        }
      );
    });
  };

  const effect10 = (element) => {
    const words = Array.from(element.querySelectorAll(".word"));
    words.forEach((word) => gsap.set(word.parentNode, { perspective: 1000 }));

    gsap.fromTo(
      words,
      {
        z: () => gsap.utils.random(500, 950),
        opacity: 0,
        xPercent: () => gsap.utils.random(-100, 100),
        yPercent: () => gsap.utils.random(-10, 10),
        rotationX: () => gsap.utils.random(-90, 90)
      },
      {
        ease: "expo",
        opacity: 1,
        rotationX: 0,
        rotationY: 0,
        xPercent: 0,
        yPercent: 0,
        z: 0,
        stagger: { each: 0.006, from: "random" },
        scrollTrigger: {
          trigger: element,
          start: "center center",
          end: "+=300%",
          scrub: true,
          pin: element.parentNode
        }
      }
    );
  };

  const runEffect = ({ element, effect, role }) => {
    prep(element, effect, role);

    if (effect === 1) effect1(element);
    if (effect === 3) effect3(element);
    if (effect === 4) effect4(element);
    if (effect === 5) effect5(element);
    if (effect === 6) effect6(element);
    if (effect === 8) effect8(element);
    if (effect === 9) effect9(element);
    if (effect === 10) effect10(element);
  };

  const restoreSplitTextElement = (element) => {
    if (!element || element.dataset.scrolltypeReady !== "true") return;
    const text = normalize(element.textContent);
    element.textContent = text;
    delete element.dataset.scrolltypeReady;
    delete element.dataset.scrolltypeWords;
    delete element.dataset.scrolltypeChars;
    delete element.dataset.scrolltypeEffect;
    delete element.dataset.scrolltypeRole;
  };

  const cleanupProtectedNativeText = () => {
    document
      .querySelectorAll(`${SAVE_DATE_SECTION_SELECTOR} [data-scrolltype-ready="true"], ${HERO_NAME_SELECTOR} [data-scrolltype-ready="true"]`)
      .forEach(restoreSplitTextElement);
  };

  const visibleChildren = (section, selector) =>
    Array.from(section.querySelectorAll(selector)).filter(isActuallyVisible);

  const animateSaveDateSections = () => {
    const sections = Array.from(document.querySelectorAll(SAVE_DATE_SECTION_SELECTOR)).filter(isActuallyVisible);

    sections.forEach((section) => {
      if (section.dataset.saveDateMotionReady === "true") return;
      section.dataset.saveDateMotionReady = "true";

      const background = section.querySelector('[data-framer-background-image-wrapper="true"]');
      const title = section.querySelector(".framer-606dnh");
      const subamuhurthamBlock = section.querySelector(".framer-gva0ce");
      const receptionBlock = section.querySelector(".framer-1lsapym");
      const venueBlocks = visibleChildren(section, ".framer-rscrz2, .framer-mrf4mv");
      const centerImage = section.querySelector(".framer-1uxsgn5");
      const footerLine = section.querySelector(".framer-1wmk78t");
      const eventTextItems = visibleChildren(
        section,
        ".framer-gva0ce [data-framer-component-type='RichTextContainer'], .framer-1lsapym [data-framer-component-type='RichTextContainer'], .framer-rscrz2 [data-framer-component-type='RichTextContainer'], .framer-mrf4mv [data-framer-component-type='RichTextContainer']"
      );
      const motionTargets = [
        background,
        title,
        subamuhurthamBlock,
        receptionBlock,
        ...venueBlocks,
        centerImage,
        footerLine,
        ...eventTextItems
      ].filter(Boolean);

      if (!motionTargets.length) return;
      gsap.set(section, { perspective: 1400, transformStyle: "preserve-3d" });
      gsap.set(motionTargets, { willChange: "transform, opacity, filter" });

      if (background) {
        gsap.fromTo(
          background,
          { scale: 1.08, yPercent: 2, autoAlpha: 0.82 },
          {
            scale: 1,
            yPercent: -2,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1
            }
          }
        );
      }

      const reveal = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "center 42%",
          scrub: 0.85
        }
      });

      if (title) {
        reveal.fromTo(
          title,
          { autoAlpha: 0, y: 110, scale: 1.14, filter: "blur(18px)" },
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.15 },
          0
        );
      }

      if (subamuhurthamBlock) {
        reveal.fromTo(
          subamuhurthamBlock,
          { autoAlpha: 0, x: -120, y: 48, rotateZ: -2.5, filter: "blur(12px)" },
          { autoAlpha: 1, x: 0, y: 0, rotateZ: 0, filter: "blur(0px)", duration: 1.05 },
          0.24
        );
      }

      if (receptionBlock) {
        reveal.fromTo(
          receptionBlock,
          { autoAlpha: 0, x: 120, y: 48, rotateZ: 2.5, filter: "blur(12px)" },
          { autoAlpha: 1, x: 0, y: 0, rotateZ: 0, filter: "blur(0px)", duration: 1.05 },
          0.3
        );
      }

      if (venueBlocks.length) {
        reveal.fromTo(
          venueBlocks,
          { autoAlpha: 0, y: 120, scale: 0.88, rotateX: 10, filter: "blur(14px)" },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1.15,
            stagger: 0.08
          },
          0.54
        );
      }

      if (eventTextItems.length) {
        reveal.fromTo(
          eventTextItems,
          { autoAlpha: 0, y: 22, filter: "blur(7px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.58,
            stagger: { each: 0.035, from: "start" }
          },
          0.68
        );
      }

      if (centerImage) {
        reveal.fromTo(
          centerImage,
          { autoAlpha: 0, y: 155, scale: 0.82, rotateX: 12, filter: "blur(16px)" },
          { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)", duration: 1.25 },
          0.82
        );

        gsap.to(centerImage, {
          y: -70,
          scale: 1.035,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "center bottom",
            end: "bottom top",
            scrub: 1.2
          }
        });
      }

      if (footerLine) {
        reveal.fromTo(
          footerLine,
          { autoAlpha: 0, y: 58, scale: 0.96, filter: "blur(10px)" },
          { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.9 },
          1.05
        );
      }
    });
  };

  const animateWeddingDetails = () => {
    const sections = Array.from(document.querySelectorAll(WEDDING_DETAILS_SELECTOR)).filter(isActuallyVisible);

    sections.forEach((section) => {
      if (section.dataset.weddingDetailsMotionReady === "true") return;
      section.dataset.weddingDetailsMotionReady = "true";

      const shell = section.querySelector(".sp-wedding-details__shell");
      const eyebrow = section.querySelector(".sp-wedding-details__eyebrow");
      const title = section.querySelector(".sp-wedding-details__title");
      const note = section.querySelector(".sp-wedding-details__note");
      const cards = Array.from(section.querySelectorAll(".sp-wedding-card"));
      const mapFrame = section.querySelector(".sp-wedding-map__frame");
      const pills = Array.from(section.querySelectorAll(".sp-wedding-pill"));
      const targets = [shell, eyebrow, title, note, mapFrame, ...cards, ...pills].filter(Boolean);

      if (!targets.length) return;

      gsap.set(targets, { autoAlpha: 1, visibility: "visible", willChange: "transform, filter" });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 86%",
          end: "center 48%",
          scrub: 0.85
        }
      });

      if (shell) {
        timeline.fromTo(
          shell,
          { y: 92, scale: 0.96, filter: "blur(16px)" },
          { y: 0, scale: 1, filter: "blur(0px)", duration: 1.05 },
          0
        );
      }

      if (eyebrow) {
        timeline.fromTo(
          eyebrow,
          { y: 22, letterSpacing: "0.34em" },
          { y: 0, letterSpacing: "0.22em", duration: 0.7 },
          0.18
        );
      }

      if (title) {
        timeline.fromTo(
          title,
          { y: 34, rotateX: -18, filter: "blur(10px)" },
          { y: 0, rotateX: 0, filter: "blur(0px)", duration: 0.88 },
          0.24
        );
      }

      if (note) {
        timeline.fromTo(
          note,
          { y: 24, filter: "blur(8px)" },
          { y: 0, filter: "blur(0px)", duration: 0.72 },
          0.38
        );
      }

      if (cards.length) {
        timeline.fromTo(
          cards,
          { y: 70, rotateX: 12, scale: 0.94, filter: "blur(12px)" },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.92,
            stagger: { each: 0.12, from: "start" }
          },
          0.52
        );
      }

      if (pills.length) {
        timeline.fromTo(
          pills,
          { y: 18, scale: 0.88 },
          { y: 0, scale: 1, duration: 0.46, stagger: 0.06 },
          0.98
        );
      }
    });
  };
  const init = () => {
    if (window.__spTextMotion?.version === MOTION_VERSION) return;

    if (!window.gsap || !window.ScrollTrigger) {
      window.__spTextMotion = {
        version: MOTION_VERSION,
        enabled: false,
        reason: "GSAP or ScrollTrigger was not available."
      };
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.__spTextMotion = {
        version: MOTION_VERSION,
        enabled: false,
        reason: "Reduced motion is enabled."
      };
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    injectStyle();
    cleanupProtectedNativeText();
    animateSaveDateSections();
    animateWeddingDetails();

    const targets = findTargets();
    targets.forEach(runEffect);

    window.__spTextMotion = {
      version: MOTION_VERSION,
      enabled: true,
      targetCount: targets.length,
      effects: targets.map(({ text, effect, role }) => ({ text, effect, role }))
    };

    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  window.addEventListener("load", () => {
    setTimeout(init, 450);
  });
})();











