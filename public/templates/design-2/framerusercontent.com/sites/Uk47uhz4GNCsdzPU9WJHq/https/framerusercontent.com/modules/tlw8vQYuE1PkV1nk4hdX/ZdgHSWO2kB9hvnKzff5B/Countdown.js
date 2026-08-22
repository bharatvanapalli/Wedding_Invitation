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
 * @framerIntrinsicWidth 400
 * @framerIntrinsicHeight 120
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
    borderRadius = 12,
    padding = 24,
    gap = 16,
    paddingX = 16,
    boxPadding = 16,
    boxWidth = 80,
    boxHeight = 80,
    boxBorderRadius = 12,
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
    },
    children: /*#__PURE__*/ _jsx("div", {
      style: { display: "flex", alignItems: "flex-start", gap },
      children: timeUnits.map((unit, index) =>
        /*#__PURE__*/ _jsxs(
          "div",
          {
            style: { display: "flex", alignItems: "flex-start" },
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
                      padding: `${boxPadding}px ${boxPadding * 1.5}px`,
                      width: `${boxWidth}px`,
                      height: `${boxHeight}px`,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    },
                    children: /*#__PURE__*/ _jsx("span", {
                      style: {
                        fontSize: font?.fontSize || "48px",
                        fontWeight: font?.fontWeight || 400,
                        fontFamily:
                          font?.fontFamily ||
                          "Georgia, 'Times New Roman', serif",
                        letterSpacing: font?.letterSpacing || "0",
                        lineHeight: font?.lineHeight || "1em",
                        color: textColor,
                        fontVariantNumeric: "tabular-nums",
                        textAlign: "center",
                      },
                      children: formatNumber(unit.value),
                    }),
                  }),
                  showLabels &&
                    /*#__PURE__*/ _jsx("span", {
                      style: {
                        fontSize: labelFont?.fontSize || "12px",
                        fontWeight: labelFont?.fontWeight || 500,
                        fontFamily:
                          labelFont?.fontFamily ||
                          "system-ui, -apple-system, sans-serif",
                        letterSpacing: labelFont?.letterSpacing || "0.15em",
                        lineHeight: labelFont?.lineHeight || "1em",
                        color: labelColor,
                        textTransform: "uppercase",
                        marginTop: 12,
                      },
                      children:
                        unit.label === "Days"
                          ? "Days"
                          : unit.label === "Hours"
                          ? "Hours"
                          : unit.label === "Minutes"
                          ? "Mins"
                          : "Sec",
                    }),
                ],
              }),
              index < timeUnits.length - 1 &&
                /*#__PURE__*/ _jsx("span", {
                  style: {
                    color: textColor,
                    fontSize: "32px",
                    fontWeight: 300,
                    marginLeft: gap,
                    lineHeight: "1em",
                    fontFamily: "Georgia, 'Times New Roman', serif",
                    marginTop: (boxHeight - 32) / 2,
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
      fontSize: "48px",
      variant: "Regular",
      letterSpacing: "0",
      lineHeight: "1em",
    },
  },
  labelFont: {
    type: ControlType.Font,
    title: "Label Font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: {
      fontSize: "12px",
      variant: "Medium",
      letterSpacing: "0.15em",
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
    defaultValue: 16,
    min: 0,
    max: 50,
    step: 1,
    unit: "px",
  },
  padding: {
    type: ControlType.Number,
    title: "Padding",
    defaultValue: 32,
    min: 8,
    max: 64,
    step: 4,
    unit: "px",
  },
  gap: {
    type: ControlType.Number,
    title: "Gap",
    defaultValue: 16,
    min: 4,
    max: 48,
    step: 4,
    unit: "px",
  },
  boxPadding: {
    type: ControlType.Number,
    title: "Box Padding",
    defaultValue: 16,
    min: 4,
    max: 40,
    step: 2,
    unit: "px",
  },
  boxWidth: {
    type: ControlType.Number,
    title: "Box Width",
    defaultValue: 80,
    min: 40,
    max: 150,
    step: 5,
    unit: "px",
  },
  boxHeight: {
    type: ControlType.Number,
    title: "Box Height",
    defaultValue: 80,
    min: 40,
    max: 200,
    step: 5,
    unit: "px",
  },
  boxBorderRadius: {
    type: ControlType.Number,
    title: "Box Radius",
    defaultValue: 12,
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
        framerIntrinsicHeight: "120",
        framerSupportedLayoutHeight: "any-prefer-fixed",
        framerSupportedLayoutWidth: "any-prefer-fixed",
        framerContractVersion: "1",
        framerIntrinsicWidth: "400",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./Countdown.map
