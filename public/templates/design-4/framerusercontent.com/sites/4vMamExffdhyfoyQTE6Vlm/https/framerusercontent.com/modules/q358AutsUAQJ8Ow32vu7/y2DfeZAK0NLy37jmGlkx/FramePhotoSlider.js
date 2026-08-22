// User request: Create a Framer code component named "FramePhotoSlider" that fills its container, renders only photos + slider controls (no frame artwork), uses stacked full-bleed cover images with smooth opacity cross-fade, autoplay loop, hover pause, touch swipe, arrows, dots, strong performance/static-render safety, and editable property controls for all requested settings.
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment,
} from "react/jsx-runtime";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
} from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { useInView } from "framer-motion";
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */ export default function FramePhotoSlider(props) {
  const defaultImages = useMemo(
    () => [
      "/templates/design-4/framerusercontent.com/images/CIkVf0764UbgekWKjC9SjuSBblw.jpg",
      "/templates/design-4/framerusercontent.com/images/jl9NpIDCydDcB6tC9RBdgWgUqY.jpg",
      "/templates/design-4/framerusercontent.com/images/CIkVf0764UbgekWKjC9SjuSBblw.jpg",
    ],
    []
  );
  const {
    images = defaultImages,
    autoPlay = true,
    interval = 4,
    transitionDuration = 0.8,
    showArrows = true,
    showDots = true,
    pauseOnHover = true,
    enableSwipe = true,
    radius = 0,
    arrowColor = "#FFFFFF",
    arrowBackground = "rgba(0,0,0,0.35)",
    dotColor = "rgba(255,255,255,0.5)",
    dotActiveColor = "#FFFFFF",
  } = props;
  const rootRef = useRef(null);
  const isInView = useInView(rootRef, { margin: "0px", amount: 0.2 });
  const isStatic = useIsStaticRenderer();
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(null);
  const validImages = useMemo(() => {
    return images.filter(
      (img) => typeof img === "string" && img.trim().length > 0
    );
  }, [images]);
  const displayImages = useMemo(() => {
    return validImages.length > 0 ? validImages : defaultImages;
  }, [defaultImages, validImages]);
  const count = displayImages.length;
  useEffect(() => {
    if (count === 0) return;
    if (index > count - 1) {
      startTransition(() => setIndex(0));
    }
  }, [count, index]);
  const goTo = useCallback(
    (target) => {
      if (count < 1) return;
      const nextIndex = (target + count) % count;
      startTransition(() => setIndex(nextIndex));
    },
    [count]
  );
  const next = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);
  const previous = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);
  useEffect(() => {
    if (isStatic) return;
    if (!autoPlay || count <= 1) return;
    if (!isInView) return;
    if (pauseOnHover && isHovered) return;
    if (typeof window === "undefined") return;
    const id = window.setInterval(() => {
      startTransition(() => {
        setIndex((prev) => (prev + 1) % count);
      });
    }, Math.max(2, interval) * 1e3);
    return () => {
      window.clearInterval(id);
    };
  }, [autoPlay, count, interval, isHovered, isInView, isStatic, pauseOnHover]);
  const onMouseEnter = useCallback(() => {
    if (!pauseOnHover) return;
    startTransition(() => setIsHovered(true));
  }, [pauseOnHover]);
  const onMouseLeave = useCallback(() => {
    if (!pauseOnHover) return;
    startTransition(() => setIsHovered(false));
  }, [pauseOnHover]);
  const onTouchStart = useCallback(
    (event) => {
      if (!enableSwipe) return;
      touchStartX.current = event.touches[0]?.clientX ?? null;
    },
    [enableSwipe]
  );
  const onTouchEnd = useCallback(
    (event) => {
      if (!enableSwipe) return;
      const startX = touchStartX.current;
      const endX = event.changedTouches[0]?.clientX;
      touchStartX.current = null;
      if (startX === null || typeof endX !== "number") return;
      const delta = endX - startX;
      const threshold = 28;
      if (Math.abs(delta) < threshold) return;
      if (delta < 0) next();
      else previous();
    },
    [enableSwipe, next, previous]
  );
  return /*#__PURE__*/ _jsxs("div", {
    ref: rootRef,
    style: {
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      borderRadius: radius,
      touchAction: enableSwipe ? "pan-y" : "auto",
    },
    onMouseEnter: onMouseEnter,
    onMouseLeave: onMouseLeave,
    onTouchStart: onTouchStart,
    onTouchEnd: onTouchEnd,
    children: [
      displayImages.map((image, i) =>
        /*#__PURE__*/ _jsx(
          "img",
          {
            src: image,
            alt: "",
            loading: "lazy",
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: i === index ? 1 : 0,
              transition: isStatic
                ? "none"
                : `opacity ${Math.max(0, transitionDuration)}s ease`,
              willChange: "opacity",
              pointerEvents: "none",
              userSelect: "none",
            },
          },
          `${image}-${i}`
        )
      ),
      showArrows &&
        count > 1 &&
        /*#__PURE__*/ _jsxs(_Fragment, {
          children: [
            /*#__PURE__*/ _jsx("button", {
              type: "button",
              "aria-label": "Previous slide",
              onClick: previous,
              style: {
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                width: 34,
                height: 34,
                borderRadius: 999,
                border: "none",
                background: arrowBackground,
                color: arrowColor,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
              },
              children: "â€¹",
            }),
            /*#__PURE__*/ _jsx("button", {
              type: "button",
              "aria-label": "Next slide",
              onClick: next,
              style: {
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                width: 34,
                height: 34,
                borderRadius: 999,
                border: "none",
                background: arrowBackground,
                color: arrowColor,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
              },
              children: "â€º",
            }),
          ],
        }),
      showDots &&
        count > 1 &&
        /*#__PURE__*/ _jsx("div", {
          style: {
            position: "absolute",
            left: "50%",
            bottom: 10,
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
            padding: "6px 10px",
            background: "rgba(0,0,0,0.18)",
            borderRadius: 999,
          },
          children: displayImages.map((_, i) =>
            /*#__PURE__*/ _jsx(
              "button",
              {
                type: "button",
                "aria-label": `Go to slide ${i + 1}`,
                onClick: () => goTo(i),
                style: {
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background: i === index ? dotActiveColor : dotColor,
                },
              },
              i
            )
          ),
        }),
    ],
  });
}
addPropertyControls(FramePhotoSlider, {
  images: {
    type: ControlType.Array,
    title: "Images",
    control: { type: ControlType.Image },
    defaultValue: [
      "/templates/design-4/framerusercontent.com/images/CIkVf0764UbgekWKjC9SjuSBblw.jpg",
      "/templates/design-4/framerusercontent.com/images/jl9NpIDCydDcB6tC9RBdgWgUqY.jpg",
      "/templates/design-4/framerusercontent.com/images/CIkVf0764UbgekWKjC9SjuSBblw.jpg",
    ],
  },
  autoPlay: {
    type: ControlType.Boolean,
    title: "Autoplay",
    defaultValue: true,
  },
  interval: {
    type: ControlType.Number,
    title: "Interval",
    defaultValue: 4,
    min: 2,
    max: 10,
    step: 0.5,
    unit: "s",
  },
  transitionDuration: {
    type: ControlType.Number,
    title: "Fade",
    defaultValue: 0.8,
    min: 0.1,
    max: 3,
    step: 0.1,
    unit: "s",
  },
  showArrows: {
    type: ControlType.Boolean,
    title: "Arrows",
    defaultValue: true,
  },
  showDots: { type: ControlType.Boolean, title: "Dots", defaultValue: true },
  pauseOnHover: {
    type: ControlType.Boolean,
    title: "Pause Hover",
    defaultValue: true,
  },
  enableSwipe: {
    type: ControlType.Boolean,
    title: "Swipe",
    defaultValue: true,
  },
  radius: {
    type: ControlType.Number,
    title: "Radius",
    defaultValue: 0,
    min: 0,
    max: 80,
    step: 1,
    unit: "px",
  },
  arrowColor: {
    type: ControlType.Color,
    title: "Arrow",
    defaultValue: "#FFFFFF",
  },
  arrowBackground: {
    type: ControlType.Color,
    title: "Arrow BG",
    defaultValue: "rgba(0,0,0,0.35)",
  },
  dotColor: {
    type: ControlType.Color,
    title: "Dot",
    defaultValue: "rgba(255,255,255,0.5)",
  },
  dotActiveColor: {
    type: ControlType.Color,
    title: "Dot Active",
    defaultValue: "#FFFFFF",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "FramePhotoSlider",
      slots: [],
      annotations: {
        framerSupportedLayoutHeight: "any",
        framerSupportedLayoutWidth: "any",
        framerContractVersion: "1",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./FramePhotoSlider.map

