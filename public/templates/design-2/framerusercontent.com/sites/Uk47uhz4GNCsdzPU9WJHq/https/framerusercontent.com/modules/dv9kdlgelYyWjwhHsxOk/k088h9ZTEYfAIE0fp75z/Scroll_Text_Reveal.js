import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import {
  useRef,
  useEffect,
  useState,
  useMemo,
  startTransition,
  useCallback,
} from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { useInView } from "framer-motion";
/**
 * Scroll Text Animation
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */ export default function TextReveal(props) {
  const {
    text = "This is a sample text that will animate as you scroll. Each word or letter will activate and change color based on your scroll position.",
    animationType = "word",
    inactiveColor = "#666666",
    activeColor = "#FFFFFF",
    font,
    animationSpeed = 50,
    triggerOffset = 0.8,
    smoothTransition = true,
    style,
  } = props;
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "0px 0px -20% 0px" });
  const isStatic = useIsStaticRenderer();
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef();
  const lastScrollTime = useRef(0);
  const textSegments = useMemo(() => {
    if (animationType === "word") {
      // Split by spaces while preserving whitespace and line breaks
      return text.split(/(\s+)/).filter((segment) => segment.length > 0);
    } else {
      // For letter mode, split each character including line breaks
      return text.split("");
    }
  }, [text, animationType]);
  const updateScrollProgress = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const elementTop = rect.top; // Calculate scroll progress based on element position
    const startTrigger = windowHeight * triggerOffset;
    const endTrigger = windowHeight * 0.2;
    let progress = 0;
    if (elementTop <= startTrigger && elementTop >= endTrigger) {
      progress = (startTrigger - elementTop) / (startTrigger - endTrigger);
    } else if (elementTop < endTrigger) {
      progress = 1;
    } // Apply easing function for smoother animation
    if (smoothTransition) {
      progress = progress * progress * (3 - 2 * progress); // Smoothstep function
    }
    progress = Math.max(0, Math.min(1, progress));
    startTransition(() => setScrollProgress(progress));
  }, [triggerOffset, smoothTransition]);
  useEffect(() => {
    if (isStatic || !isInView) return;
    const handleScroll = () => {
      const now = Date.now();
      if (now - lastScrollTime.current < 16) return; // Throttle to ~60fps
      lastScrollTime.current = now;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(updateScrollProgress);
    };
    updateScrollProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollProgress);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isInView, isStatic, updateScrollProgress]);
  const activeSegmentCount = Math.floor(scrollProgress * textSegments.length);
  if (isStatic) {
    return /*#__PURE__*/ _jsxs("div", {
      ref: containerRef,
      style: {
        ...style,
        position: "relative",
        width: "100%",
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        ...font,
      },
      children: [
        /*#__PURE__*/ _jsx("span", {
          style: { color: activeColor },
          children: text.substring(0, Math.floor(text.length * 0.3)),
        }),
        /*#__PURE__*/ _jsx("span", {
          style: { color: inactiveColor },
          children: text.substring(Math.floor(text.length * 0.3)),
        }),
      ],
    });
  }
  return /*#__PURE__*/ _jsx("div", {
    ref: containerRef,
    style: {
      ...style,
      position: "relative",
      width: "100%",
      whiteSpace: "pre-wrap",
      wordWrap: "break-word",
      ...font,
    },
    children: textSegments.map((segment, index) => {
      const isActive = index < activeSegmentCount;
      const isCurrentlyActivating =
        index === Math.floor(activeSegmentCount) && scrollProgress > 0;
      const segmentColor = isActive ? activeColor : inactiveColor;
      const transition =
        isCurrentlyActivating && smoothTransition
          ? `color ${animationSpeed}ms cubic-bezier(0.4, 0, 0.2, 1)`
          : "none";
      return /*#__PURE__*/ _jsx(
        "span",
        {
          style: {
            color: segmentColor,
            transition,
            whiteSpace: "pre-wrap",
            willChange: "color",
          },
          children: segment,
        },
        index
      );
    }),
  });
}
addPropertyControls(TextReveal, {
  text: {
    type: ControlType.String,
    title: "Text",
    defaultValue:
      "This is a sample text that will animate as you scroll. Each word or letter will activate and change color based on your scroll position.",
    displayTextArea: true,
  },
  animationType: {
    type: ControlType.Enum,
    title: "Animation Type",
    options: ["word", "letter"],
    defaultValue: "word",
    displaySegmentedControl: true,
  },
  inactiveColor: {
    type: ControlType.Color,
    title: "Inactive Color",
    defaultValue: "#666666",
  },
  activeColor: {
    type: ControlType.Color,
    title: "Active Color",
    defaultValue: "#FFFFFF",
  },
  font: {
    type: ControlType.Font,
    title: "Font",
    defaultValue: {
      fontSize: "24px",
      variant: "Medium",
      letterSpacing: "-0.01em",
      lineHeight: "1.4em",
    },
    controls: "extended",
    defaultFontType: "sans-serif",
  },
  animationSpeed: {
    type: ControlType.Number,
    title: "Animation Speed",
    defaultValue: 50,
    min: 10,
    max: 500,
    step: 10,
    unit: "ms",
  },
  triggerOffset: {
    type: ControlType.Number,
    title: "Trigger Offset",
    defaultValue: 0.8,
    min: 0.1,
    max: 1,
    step: 0.1,
    unit: "",
  },
  smoothTransition: {
    type: ControlType.Boolean,
    title: "Smooth Transition",
    defaultValue: true,
    enabledTitle: "On",
    disabledTitle: "Off",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "TextReveal",
      slots: [],
      annotations: {
        framerSupportedLayoutHeight: "auto",
        framerSupportedLayoutWidth: "any-prefer-fixed",
        framerContractVersion: "1",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./Scroll_Text_Reveal.map
