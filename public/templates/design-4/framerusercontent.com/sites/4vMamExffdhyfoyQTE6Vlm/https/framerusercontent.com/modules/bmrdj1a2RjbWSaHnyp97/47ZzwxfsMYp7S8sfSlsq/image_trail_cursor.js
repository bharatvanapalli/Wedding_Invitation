import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import {
  addPropertyControls,
  ControlType,
  RenderTarget,
  useIsStaticRenderer,
} from "framer";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react"; // â”€â”€â”€ Default fallback images â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const DEFAULT_IMAGES = [
  "/templates/design-4/framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
  "/templates/design-4/framerusercontent.com/images/aNsAT3jCvt4zglbWCUoFe33Q.jpg",
  "/templates/design-4/framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
  "/templates/design-4/framerusercontent.com/images/2uTNEj5aTl2K3NJaEFWMbnrA.jpg",
  "/templates/design-4/framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
  "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
  "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
  "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800&q=80",
  "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=800&q=80",
  "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=800&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
  "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&q=80",
  "https://images.unsplash.com/photo-1414609245224-afa02bfb3fda?w=800&q=80",
  "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=800&q=80",
  "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
];
/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 800
 * @framerDisableUnlink
 */ export default function ImageTrailCursor({
  images = [],
  imageMode = "random",
  spawnMode = "continuous",
  scrollSpawnMode = "distance-gap",
  imageSize = { width: 200, height: 200 },
  imageCount = 35,
  imageLifespan = 750,
  removalDelay = 50,
  mouseThreshold = 100,
  scrollThreshold = 120,
  scrollDistanceThreshold = 80,
  idleCursorInterval = 300,
  borderRadius = "4px",
  objectFit = "cover",
  maxRotation = 25,
  inTransition = {
    type: "tween",
    duration: 0.75,
    ease: [0.25, 0.46, 0.45, 0.94],
  },
  outTransition = { type: "tween", duration: 1, ease: [0.87, 0, 0.13, 1] },
  backgroundColor = "transparent",
  showAdvanced = false,
  style,
}) {
  const isCanvas = RenderTarget.current() === RenderTarget.canvas;
  const isStaticRenderer = useIsStaticRenderer();
  const imageWidth = imageSize?.width ?? 200;
  const imageHeight = imageSize?.height ?? 200;
  const containerRef = useRef(null);
  const trailRef = useRef([]);
  const trailIdRef = useRef(0);
  const imageIndexRef = useRef(0);
  const lastRandomIndexRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const isMovingRef = useRef(false);
  const isCursorInContainerRef = useRef(false);
  const lastRemovalTimeRef = useRef(0);
  const lastSteadyImageTimeRef = useRef(0);
  const lastScrollSpawnTimeRef = useRef(0);
  const accumulatedScrollRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const isScrollingRef = useRef(false);
  const rafIdRef = useRef(null);
  const moveTimeoutRef = useRef(null);
  const scrollTimeoutRef = useRef(null);
  const scrollEndTimeoutRef = useRef(null);
  const [trail, setTrail] = useState([]);
  const [isInViewport, setIsInViewport] = useState(false);
  const syncTrail = useCallback((nextTrail) => {
    trailRef.current = nextTrail;
    setTrail(nextTrail);
  }, []);
  const resolvedImages = useCallback(() => {
    if (images && images.length > 0) {
      return images
        .map((item) => item?.image?.src)
        .filter((src) => Boolean(src));
    }
    return DEFAULT_IMAGES;
  }, [images]);
  useEffect(() => {
    imageIndexRef.current = 0;
    lastRandomIndexRef.current = null;
  }, [images, imageMode]);
  const getNextImageSrc = useCallback(() => {
    const imgSrcs = resolvedImages();
    if (imgSrcs.length === 0) return null;
    if (imageMode === "ordered") {
      const nextIndex = imageIndexRef.current % imgSrcs.length;
      imageIndexRef.current = (imageIndexRef.current + 1) % imgSrcs.length;
      return imgSrcs[nextIndex];
    }
    if (imgSrcs.length === 1) return imgSrcs[0];
    let nextIndex = Math.floor(Math.random() * imgSrcs.length);
    if (lastRandomIndexRef.current !== null && imgSrcs.length > 1) {
      let safety = 0;
      while (nextIndex === lastRandomIndexRef.current && safety < 5) {
        nextIndex = Math.floor(Math.random() * imgSrcs.length);
        safety += 1;
      }
    }
    lastRandomIndexRef.current = nextIndex;
    return imgSrcs[nextIndex];
  }, [imageMode, resolvedImages]);
  const hasMovedEnough = useCallback(() => {
    const dx = mouseRef.current.x - lastMouseRef.current.x;
    const dy = mouseRef.current.y - lastMouseRef.current.y;
    return Math.sqrt(dx * dx + dy * dy) > mouseThreshold;
  }, [mouseThreshold]);
  const createImage = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const src = getNextImageSrc();
    if (!src) return;
    const rect = container.getBoundingClientRect();
    const rotation = (Math.random() - 0.5) * maxRotation * 2;
    const nextItem = {
      id: trailIdRef.current++,
      src, // Mouse coords are already relative to viewport; subtract container
      // rect to get position local to the container element
      x: mouseRef.current.x - rect.left,
      y: mouseRef.current.y - rect.top,
      rotation,
      removeTime: Date.now() + imageLifespan,
    };
    const currentTrail = trailRef.current;
    const cappedTrail =
      currentTrail.length >= imageCount
        ? currentTrail.slice(currentTrail.length - imageCount + 1)
        : currentTrail;
    syncTrail([...cappedTrail, nextItem]);
  }, [getNextImageSrc, imageCount, imageLifespan, maxRotation, syncTrail]);
  const createTrailImage = useCallback(() => {
    if (!isCursorInContainerRef.current) return;
    const now = Date.now();
    if (isMovingRef.current && hasMovedEnough()) {
      lastMouseRef.current = { ...mouseRef.current };
      createImage();
      return;
    }
    if (
      spawnMode === "continuous" &&
      !isMovingRef.current &&
      now - lastSteadyImageTimeRef.current > idleCursorInterval
    ) {
      lastSteadyImageTimeRef.current = now;
      createImage();
    }
  }, [createImage, hasMovedEnough, idleCursorInterval, spawnMode]);
  const createScrollTrailImage = useCallback(() => {
    if (!isCursorInContainerRef.current) return;
    lastMouseRef.current.x +=
      (mouseThreshold + 10) * (Math.random() > 0.5 ? 1 : -1);
    lastMouseRef.current.y +=
      (mouseThreshold + 10) * (Math.random() > 0.5 ? 1 : -1);
    createImage();
    lastMouseRef.current = { ...mouseRef.current };
  }, [createImage, mouseThreshold]);
  const removeOldImages = useCallback(() => {
    const now = Date.now();
    if (now - lastRemovalTimeRef.current < removalDelay) return;
    if (trailRef.current.length === 0) return;
    const oldest = trailRef.current[0];
    if (now >= oldest.removeTime) {
      syncTrail(trailRef.current.slice(1));
      lastRemovalTimeRef.current = now;
    }
  }, [removalDelay, syncTrail]);
  const animate = useCallback(() => {
    createTrailImage();
    removeOldImages();
    rafIdRef.current = requestAnimationFrame(animate);
  }, [createTrailImage, removeOldImages]); // â”€â”€â”€ Intersection Observer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    if (isStaticRenderer) return;
    const element = containerRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isStaticRenderer]); // â”€â”€â”€ Scroll listener (window only â€” no alternative exists) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    if (isStaticRenderer || !isInViewport) return;
    const handleScrollMoving = () => {
      // Re-check containment each scroll tick using last known mouse pos
      isCursorInContainerRef.current = containerRef.current
        ? (() => {
            const rect = containerRef.current.getBoundingClientRect();
            const { x, y } = mouseRef.current;
            return (
              x >= rect.left &&
              x <= rect.right &&
              y >= rect.top &&
              y <= rect.bottom
            );
          })()
        : false;
      if (isCursorInContainerRef.current) {
        isMovingRef.current = true;
        lastMouseRef.current.x += (Math.random() - 0.5) * 10;
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
          isMovingRef.current = false;
        }, 100);
      }
    };
    const handleScrollTrail = () => {
      isScrollingRef.current = true;
      if (scrollSpawnMode === "time-gap") {
        const now = Date.now();
        if (now - lastScrollSpawnTimeRef.current >= scrollThreshold) {
          createScrollTrailImage();
          lastScrollSpawnTimeRef.current = now;
        }
      } else {
        const currentY = window.scrollY;
        const delta = Math.abs(currentY - lastScrollYRef.current);
        lastScrollYRef.current = currentY;
        accumulatedScrollRef.current += delta;
        if (accumulatedScrollRef.current >= scrollDistanceThreshold) {
          createScrollTrailImage();
          accumulatedScrollRef.current =
            accumulatedScrollRef.current % scrollDistanceThreshold;
        }
      }
      if (scrollEndTimeoutRef.current)
        clearTimeout(scrollEndTimeoutRef.current);
      scrollEndTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
        lastSteadyImageTimeRef.current = Date.now();
        lastScrollSpawnTimeRef.current = 0;
        accumulatedScrollRef.current = 0;
        scrollEndTimeoutRef.current = null;
      }, 150);
    }; // Scroll cannot be scoped to a container element â€” window is the only
    // viable target. Listeners are passive and only read scroll position;
    // they do not modify any page-level state.
    window.addEventListener("scroll", handleScrollMoving, { passive: true });
    window.addEventListener("scroll", handleScrollTrail, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollMoving);
      window.removeEventListener("scroll", handleScrollTrail);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (scrollEndTimeoutRef.current)
        clearTimeout(scrollEndTimeoutRef.current);
      scrollTimeoutRef.current = null;
      scrollEndTimeoutRef.current = null;
      isScrollingRef.current = false;
      lastScrollSpawnTimeRef.current = 0;
      accumulatedScrollRef.current = 0;
      lastScrollYRef.current = 0;
    };
  }, [
    isStaticRenderer,
    isInViewport,
    createScrollTrailImage,
    scrollSpawnMode,
    scrollThreshold,
    scrollDistanceThreshold,
  ]); // â”€â”€â”€ RAF loop â€” starts/stops with viewport visibility â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    if (isStaticRenderer || !isInViewport) {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      return;
    }
    rafIdRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [isStaticRenderer, isInViewport, animate]); // â”€â”€â”€ Canvas / static placeholder â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  if (isStaticRenderer || isCanvas) {
    const hasUserImages = images?.length > 0;
    return /*#__PURE__*/ _jsx("div", {
      style: {
        ...style,
        width: "100%",
        height: "100%",
        ...(backgroundColor ? { backgroundColor } : {}),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        fontFamily: "sans-serif",
        userSelect: "none",
      },
      children:
        !hasUserImages &&
        /*#__PURE__*/ _jsxs("div", {
          style: {
            width: "100%",
            maxWidth: 380,
            minHeight: 160,
            background: "#F3F0FF",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            borderRadius: 8,
            padding: 30,
            border: "2px dashed #957CFC",
            textAlign: "center",
            fontFamily: "Inter",
          },
          children: [
            /*#__PURE__*/ _jsxs("div", {
              style: {
                color: "#7959F7",
                fontWeight: 700,
                fontSize: 18,
                lineHeight: 1.2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              },
              children: [
                /*#__PURE__*/ _jsxs("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    /*#__PURE__*/ _jsx("path", {
                      d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",
                    }),
                    /*#__PURE__*/ _jsx("path", { d: "m14 19 3 3v-5.5" }),
                    /*#__PURE__*/ _jsx("path", { d: "m17 22 3-3" }),
                    /*#__PURE__*/ _jsx("circle", { cx: "9", cy: "9", r: "2" }),
                  ],
                }),
                /*#__PURE__*/ _jsx("span", { children: "Image Trail Cursor" }),
              ],
            }),
            /*#__PURE__*/ _jsxs("div", {
              style: { color: "#7959F7", fontSize: 14, lineHeight: 1.3 },
              children: [
                "Showing demo images for preview. Add your own via the",
                " ",
                /*#__PURE__*/ _jsx("span", {
                  style: { fontWeight: 600 },
                  children: "Images panel",
                }),
                " ",
                "on the right - demo images will be replaced automatically.",
              ],
            }),
          ],
        }),
    });
  } // â”€â”€â”€ Live container â€” all mouse handling scoped here â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  return /*#__PURE__*/ _jsx("div", {
    ref: containerRef,
    style: {
      ...style,
      position: "relative",
      width: "100%",
      height: "100%",
      ...(backgroundColor ? { backgroundColor } : {}),
      overflow: "visible",
    }, // âœ… Mouse enter: cursor has entered the container
    onMouseEnter: (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      lastMouseRef.current = { ...mouseRef.current };
      isCursorInContainerRef.current = true;
    }, // âœ… Mouse leave: cursor has left â€” stop spawning
    onMouseLeave: () => {
      isCursorInContainerRef.current = false;
      isMovingRef.current = false;
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current);
        moveTimeoutRef.current = null;
      }
    }, // âœ… Mouse move: scoped to container, replaces document mousemove
    onMouseMove: (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      isCursorInContainerRef.current = true;
      isMovingRef.current = true;
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
      moveTimeoutRef.current = setTimeout(() => {
        isMovingRef.current = false;
      }, 100);
    },
    children: /*#__PURE__*/ _jsx(AnimatePresence, {
      initial: false,
      children: trail.map((item) =>
        /*#__PURE__*/ _jsx(
          "div",
          {
            style: {
              position: "absolute",
              left: item.x,
              top: item.y,
              width: imageWidth,
              height: imageHeight,
              transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
              pointerEvents: "none",
              userSelect: "none",
              willChange: "transform",
            },
            children: /*#__PURE__*/ _jsx(motion.img, {
              src: item.src,
              alt: "",
              initial: { scale: 0 },
              animate: { scale: 1 },
              exit: { scale: 0, transition: outTransition },
              transition: inTransition,
              style: {
                width: "100%",
                height: "100%",
                objectFit,
                borderRadius,
                display: "block",
                pointerEvents: "none",
                userSelect: "none",
                willChange: "transform",
              },
            }),
          },
          item.id
        )
      ),
    }),
  });
} // â”€â”€â”€ Display Name â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ImageTrailCursor.displayName = "Image Trail Cursor"; // â”€â”€â”€ Property Controls â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
addPropertyControls(ImageTrailCursor, {
  images: {
    type: ControlType.Array,
    title: "Images",
    control: {
      type: ControlType.Object,
      controls: { image: { type: ControlType.ResponsiveImage } },
    },
  },
  imageMode: {
    type: ControlType.Enum,
    title: "Image Mode",
    options: ["random", "ordered"],
    optionTitles: ["Random", "Ordered"],
    defaultValue: "random",
    displaySegmentedControl: true,
  },
  spawnMode: {
    type: ControlType.Enum,
    title: "Spawn Mode",
    options: ["continuous", "trail-only"],
    optionTitles: ["Continuous", "Trail Only"],
    defaultValue: "continuous",
    displaySegmentedControl: true,
    segmentedControlDirection: "vertical",
    description:
      "Continuous also spawns images while the cursor is idle. Trail Only spawns images only during movement or scroll.",
  },
  backgroundColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "#fcfcfc",
    optional: true,
  },
  imageSize: {
    type: ControlType.Object,
    title: "Image Size",
    controls: {
      width: {
        type: ControlType.Number,
        title: "W",
        defaultValue: 200,
        min: 50,
        max: 600,
        step: 10,
        unit: "px",
      },
      height: {
        type: ControlType.Number,
        title: "H",
        defaultValue: 200,
        min: 50,
        max: 600,
        step: 10,
        unit: "px",
      },
    },
    defaultValue: { width: 200, height: 200 },
  },
  borderRadius: {
    type: ControlType.BorderRadius,
    title: "Corner Radius",
    defaultValue: "4px",
  },
  objectFit: {
    type: ControlType.Enum,
    title: "Image Fit",
    options: ["cover", "contain", "fill"],
    optionTitles: ["Cover", "Contain", "Fill"],
    defaultValue: "cover",
    displaySegmentedControl: true,
  },
  maxRotation: {
    type: ControlType.Number,
    title: "Max Tilt",
    defaultValue: 25,
    min: 0,
    max: 90,
    step: 1,
    unit: "\xb0",
  },
  imageCount: {
    type: ControlType.Number,
    title: "Trail Length",
    defaultValue: 35,
    min: 1,
    max: 100,
    step: 1,
    description: "Max images visible on screen at once",
  },
  imageLifespan: {
    type: ControlType.Number,
    title: "Lifespan",
    defaultValue: 750,
    min: 100,
    max: 5e3,
    step: 50,
    unit: "ms",
    description: "How long each image stays visible before it exits",
  },
  inTransition: {
    type: ControlType.Transition,
    title: "Animate In",
    defaultValue: {
      type: "tween",
      duration: 0.75,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  outTransition: {
    type: ControlType.Transition,
    title: "Animate Out",
    defaultValue: { type: "tween", duration: 1, ease: [0.87, 0, 0.13, 1] },
  },
  showAdvanced: {
    type: ControlType.Boolean,
    title: "Advanced",
    defaultValue: false,
    enabledTitle: "Show",
    disabledTitle: "Hide",
  },
  mouseThreshold: {
    type: ControlType.Number,
    title: "Spawn Distance",
    defaultValue: 100,
    min: 10,
    max: 300,
    step: 5,
    unit: "px",
    description: "Cursor travel distance before a new image spawns",
    hidden: (props) => !props.showAdvanced,
  },
  scrollSpawnMode: {
    type: ControlType.Enum,
    title: "Scroll Mode",
    options: ["distance-gap", "time-gap"],
    optionTitles: ["Distance Gap", "Time Gap"],
    defaultValue: "distance-gap",
    displaySegmentedControl: true,
    segmentedControlDirection: "vertical",
    description:
      "Distance Gap mirrors cursor trail spacing. Time Gap spawns on a fixed ms interval.",
    hidden: (props) => !props.showAdvanced,
  },
  scrollDistanceThreshold: {
    type: ControlType.Number,
    title: "Scroll Distance",
    defaultValue: 80,
    min: 10,
    max: 400,
    step: 5,
    unit: "px",
    description:
      "Scroll distance required before a new image spawns â€” mirrors cursor Spawn Distance",
    hidden: (props) =>
      !props.showAdvanced || props.scrollSpawnMode === "time-gap",
  },
  scrollThreshold: {
    type: ControlType.Number,
    title: "Scroll Time Gap",
    defaultValue: 120,
    min: 16,
    max: 1e3,
    step: 10,
    unit: "ms",
    description: "Time gap between images spawned while scrolling",
    hidden: (props) =>
      !props.showAdvanced || props.scrollSpawnMode === "distance-gap",
  },
  idleCursorInterval: {
    type: ControlType.Number,
    title: "Idle Rate",
    defaultValue: 300,
    min: 50,
    max: 2e3,
    step: 50,
    unit: "ms",
    description: "How often an image spawns when the cursor is still",
    hidden: (props) => !props.showAdvanced || props.spawnMode === "trail-only",
  },
  removalDelay: {
    type: ControlType.Number,
    title: "Removal Delay",
    defaultValue: 50,
    min: 0,
    max: 500,
    step: 10,
    unit: "ms",
    hidden: (props) => !props.showAdvanced,
    description:
      "Stagger delay between consecutive image removals\n\nMade with â¤ï¸ by [Soyeb](https://framer.link/project)\n*Version:* 1.0.1",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "ImageTrailCursor",
      slots: [],
      annotations: {
        framerIntrinsicWidth: "1200",
        framerSupportedLayoutHeight: "any-prefer-fixed",
        framerSupportedLayoutWidth: "any-prefer-fixed",
        framerIntrinsicHeight: "800",
        framerDisableUnlink: "",
        framerContractVersion: "1",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./image_trail_cursor.map

