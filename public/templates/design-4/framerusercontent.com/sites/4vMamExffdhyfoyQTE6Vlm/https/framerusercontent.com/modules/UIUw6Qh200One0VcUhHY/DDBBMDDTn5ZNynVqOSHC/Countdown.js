import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState, useMemo, startTransition } from "react";
import { addPropertyControls, ControlType } from "framer";
function calculateTimeLeft(targetDate) {
  const difference = new Date(targetDate).getTime() - new Date().getTime();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1e3 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1e3 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1e3 / 60) % 60),
    seconds: Math.floor((difference / 1e3) % 60),
  };
}
function formatNumber(num) {
  return num.toString().padStart(2, "0");
}
/**
 * Time Countdown
 *
 * A countdown timer that displays days, hours, minutes, and seconds until a target date.
 *
 * @framerIntrinsicWidth 320
 * @framerIntrinsicHeight 80
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */ export default function Countdown(props) {
  const {
    targetDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString(),
    backgroundColor = "#FFFFFF",
    textColor = "#000000",
    labelColor = "#666666",
    font,
    labelFont,
    showLabels = true,
    borderRadius = 8,
    padding = 12,
    gap = 8,
    boxPadding = 8,
    boxWidth = 56,
    boxHeight = 56,
    boxBorderRadius = 8,
  } = props;
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    const timer = setInterval(() => {
      startTransition(() => {
        setTimeLeft(calculateTimeLeft(targetDate));
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, [targetDate]);
  const timeUnits = useMemo(
    () => [
      { value: timeLeft.days, label: "Days" },
      { value: timeLeft.hours, label: "Hours" },
      { value: timeLeft.minutes, label: "Minutes" },
      { value: timeLeft.seconds, label: "Seconds" },
    ],
    [timeLeft]
  );
  const isFixedWidth = props?.style && props.style.width === "100%";
  const responsiveStyles = useMemo(
    () => ({
      container: { flexWrap: "nowrap", width: "100%", minWidth: 0 },
      unitWrapper: { flex: "0 1 auto", minWidth: 0 },
      box: {
        width: `clamp(44px, 12vw, ${boxWidth}px)`,
        height: `clamp(44px, 12vw, ${boxHeight}px)`,
        minWidth: 44,
        minHeight: 44,
        padding: `clamp(4px, 2vw, ${boxPadding}px) clamp(6px, 3vw, ${
          boxPadding * 1.5
        }px)`,
      },
      number: { fontSize: `clamp(18px, 5vw, ${font?.fontSize || "32px"})` },
      separator: {
        fontSize: "clamp(16px, 4vw, 24px)",
        marginLeft: `clamp(4px, 2vw, ${gap}px)`,
        marginTop: 0,
        alignSelf: "center",
      },
      label: {
        fontSize: `clamp(8px, 2.5vw, ${labelFont?.fontSize || "10px"})`,
        marginTop: 6,
        letterSpacing: "0.1em",
      },
    }),
    [boxWidth, boxHeight, boxPadding, gap, font, labelFont]
  );
  if (!mounted) {
    return /*#__PURE__*/ _jsx("div", {
      style: {
        ...props.style,
        position: "relative",
        background: backgroundColor,
        borderRadius,
        padding,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minWidth: isFixedWidth ? undefined : "max-content",
      },
      children: /*#__PURE__*/ _jsx("span", {
        style: { color: textColor },
        children: "Loading...",
      }),
    });
  }
  return /*#__PURE__*/ _jsx("div", {
    style: {
      ...props.style,
      position: "relative",
      background: backgroundColor,
      borderRadius,
      padding,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minWidth: isFixedWidth ? undefined : "max-content",
      maxWidth: "100%",
      boxSizing: "border-box",
    },
    children: /*#__PURE__*/ _jsx("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap,
        ...responsiveStyles.container,
      },
      children: timeUnits.map((unit, index) =>
        /*#__PURE__*/ _jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...responsiveStyles.unitWrapper,
            },
            children: [
              /*#__PURE__*/ _jsxs("div", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                },
                children: [
                  /*#__PURE__*/ _jsx("div", {
                    style: {
                      backgroundColor: "#FFFFFF",
                      borderRadius: boxBorderRadius,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                      ...responsiveStyles.box,
                    },
                    children: /*#__PURE__*/ _jsx("span", {
                      style: {
                        fontWeight: font?.fontWeight || 600,
                        fontFamily:
                          font?.fontFamily ||
                          "system-ui, -apple-system, sans-serif",
                        letterSpacing: font?.letterSpacing || "-0.02em",
                        lineHeight: font?.lineHeight || "1em",
                        color: textColor,
                        fontVariantNumeric: "tabular-nums",
                        textAlign: "center",
                        ...responsiveStyles.number,
                      },
                      children: formatNumber(unit.value),
                    }),
                  }),
                  showLabels &&
                    /*#__PURE__*/ _jsx("span", {
                      style: {
                        fontWeight: labelFont?.fontWeight || 500,
                        fontFamily:
                          labelFont?.fontFamily ||
                          "system-ui, -apple-system, sans-serif",
                        letterSpacing: labelFont?.letterSpacing || "0.1em",
                        lineHeight: labelFont?.lineHeight || "1em",
                        color: labelColor,
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                        ...responsiveStyles.label,
                      },
                      children:
                        unit.label === "Days"
                          ? "D"
                          : unit.label === "Hours"
                          ? "H"
                          : unit.label === "Minutes"
                          ? "M"
                          : "S",
                    }),
                ],
              }),
              index < timeUnits.length - 1 &&
                /*#__PURE__*/ _jsx("span", {
                  style: {
                    color: textColor,
                    fontWeight: 300,
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    opacity: 0.6,
                    ...responsiveStyles.separator,
                  },
                  children: ":",
                }),
            ],
          },
          unit.label
        )
      ),
    }),
  });
}
addPropertyControls(Countdown, {
  targetDate: {
    type: ControlType.Date,
    title: "Target Date",
    displayTime: true,
  },
  backgroundColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "#F5F3EF",
  },
  textColor: {
    type: ControlType.Color,
    title: "Text Color",
    defaultValue: "#1A1A1A",
  },
  labelColor: {
    type: ControlType.Color,
    title: "Label Color",
    defaultValue: "#888888",
  },
  font: {
    type: ControlType.Font,
    title: "Number Font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: {
      fontSize: "32px",
      variant: "Semibold",
      letterSpacing: "-0.02em",
      lineHeight: "1em",
    },
  },
  labelFont: {
    type: ControlType.Font,
    title: "Label Font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: {
      fontSize: "10px",
      variant: "Medium",
      letterSpacing: "0.1em",
      lineHeight: "1em",
    },
  },
  showLabels: {
    type: ControlType.Boolean,
    title: "Show Labels",
    defaultValue: true,
    enabledTitle: "Show",
    disabledTitle: "Hide",
  },
  borderRadius: {
    type: ControlType.Number,
    title: "Border Radius",
    defaultValue: 8,
    min: 0,
    max: 50,
    step: 1,
    unit: "px",
  },
  padding: {
    type: ControlType.Number,
    title: "Padding",
    defaultValue: 12,
    min: 4,
    max: 64,
    step: 4,
    unit: "px",
  },
  gap: {
    type: ControlType.Number,
    title: "Gap",
    defaultValue: 8,
    min: 2,
    max: 48,
    step: 2,
    unit: "px",
  },
  boxPadding: {
    type: ControlType.Number,
    title: "Box Padding",
    defaultValue: 8,
    min: 2,
    max: 40,
    step: 2,
    unit: "px",
  },
  boxWidth: {
    type: ControlType.Number,
    title: "Box Width",
    defaultValue: 56,
    min: 32,
    max: 150,
    step: 4,
    unit: "px",
  },
  boxHeight: {
    type: ControlType.Number,
    title: "Box Height",
    defaultValue: 56,
    min: 32,
    max: 200,
    step: 4,
    unit: "px",
  },
  boxBorderRadius: {
    type: ControlType.Number,
    title: "Box Radius",
    defaultValue: 8,
    min: 0,
    max: 30,
    step: 1,
    unit: "px",
  },
});
Countdown.displayName = "Time Countdown";
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "Countdown",
      slots: [],
      annotations: {
        framerIntrinsicHeight: "80",
        framerContractVersion: "1",
        framerSupportedLayoutWidth: "any-prefer-fixed",
        framerSupportedLayoutHeight: "any-prefer-fixed",
        framerIntrinsicWidth: "320",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./Countdown.map

