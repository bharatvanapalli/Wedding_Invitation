import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  startTransition,
  useMemo,
} from "react";
import { addPropertyControls, ControlType, RenderTarget } from "framer";
/**
 * Floating Music Player
 *
 * A luxury floating music player for wedding and event invitations.
 * Stays fixed at bottom-right corner with persistent playback state.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */ export default function FloatingMusicPlayer(props) {
  const {
    audioUrl:
      audioFile = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    audioLink = "",
    useLink = false,
    autoplay = false,
    showTime = true,
    showVolume = true,
    volume = 0.7,
    primaryColor = "#1a1a1a",
    accentColor = "#c9a962",
    backgroundColor = "#ffffff",
    buttonSize = 56,
    borderRadius = 28,
    shadowOpacity = 0.15,
    animationDuration = 0.3,
    storageKey = "musicPlayerState",
  } = props; // Determine the actual audio source
  const audioSrc = useMemo(() => {
    if (useLink && audioLink) {
      return audioLink;
    }
    return audioFile;
  }, [useLink, audioLink, audioFile]);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentVolume, setCurrentVolume] = useState(volume);
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isStatic =
    RenderTarget.current() === RenderTarget.canvas ||
    RenderTarget.current() === RenderTarget.thumbnail; // Load saved state from localStorage
  useEffect(() => {
    if (typeof window === "undefined" || isStatic) return;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const state = JSON.parse(saved);
        if (state.wasPlaying !== undefined) {
          setIsPlaying(state.wasPlaying);
        }
        if (state.volume !== undefined) {
          setCurrentVolume(state.volume);
        }
        if (state.currentTime !== undefined && audioRef.current) {
          audioRef.current.currentTime = state.currentTime;
        }
      }
    } catch (e) {
      console.error("Failed to load music player state:", e);
    }
  }, [storageKey, isStatic]); // Save state to localStorage
  const saveState = useCallback(
    (playing, vol, time) => {
      if (typeof window === "undefined") return;
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            wasPlaying: playing,
            volume: vol,
            currentTime: time,
          })
        );
      } catch (e) {
        console.error("Failed to save music player state:", e);
      }
    },
    [storageKey]
  ); // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isStatic) return;
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (isPlaying) {
        saveState(true, currentVolume, audio.currentTime);
      }
    };
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoaded(true);
    };
    const handleEnded = () => {
      startTransition(() => setIsPlaying(false));
      saveState(false, currentVolume, 0);
    };
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentVolume, isPlaying, saveState, isStatic]); // Handle play/pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isStatic) return;
    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked by browser
          startTransition(() => setIsPlaying(false));
        });
      }
    } else {
      audio.pause();
    }
    saveState(isPlaying, currentVolume, currentTime);
  }, [isPlaying, currentVolume, currentTime, saveState, isStatic]); // Handle volume changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = currentVolume;
    }
  }, [currentVolume]); // Handle autoplay on mount
  useEffect(() => {
    if (autoplay && !isStatic && isLoaded) {
      const audio = audioRef.current;
      if (audio) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => startTransition(() => setIsPlaying(true)))
            .catch(() => {
              // Autoplay blocked
            });
        }
      }
    }
  }, [autoplay, isLoaded, isStatic]); // Visibility animation
  useEffect(() => {
    if (isStatic) return;
    const timer = setTimeout(() => {
      startTransition(() => setIsVisible(true));
    }, 100);
    return () => clearTimeout(timer);
  }, [isStatic]);
  const togglePlay = useCallback(() => {
    startTransition(() => setIsPlaying((prev) => !prev));
  }, []);
  const toggleExpand = useCallback(() => {
    startTransition(() => setIsExpanded((prev) => !prev));
  }, []);
  const handleVolumeChange = useCallback(
    (e) => {
      const newVolume = parseFloat(e.target.value);
      setCurrentVolume(newVolume);
      saveState(isPlaying, newVolume, currentTime);
    },
    [isPlaying, currentTime, saveState]
  );
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }; // Static preview for canvas
  if (isStatic) {
    return /*#__PURE__*/ _jsx("div", {
      style: {
        width: buttonSize,
        height: buttonSize,
        borderRadius,
        background: backgroundColor,
        boxShadow: `0 4px 20px rgba(0, 0, 0, ${shadowOpacity})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `1px solid ${accentColor}`,
      },
      children: /*#__PURE__*/ _jsx(PlayIcon, {
        color: primaryColor,
        size: buttonSize * 0.4,
      }),
    });
  }
  return /*#__PURE__*/ _jsxs("div", {
    style: {
      position: "fixed",
      bottom: 24,
      left: 24,
      zIndex: 9999,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(20px)",
      transition: `opacity ${animationDuration}s ease, transform ${animationDuration}s ease`,
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    children: [
      /*#__PURE__*/ _jsx("audio", {
        ref: audioRef,
        src: audioSrc,
        preload: "metadata",
        loop: true,
      }),
      /*#__PURE__*/ _jsxs("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: isExpanded ? 16 : 0,
          padding: isExpanded ? "12px 16px" : 0,
          background: backgroundColor,
          borderRadius: isExpanded ? 16 : borderRadius,
          boxShadow: `0 4px 24px rgba(0, 0, 0, ${shadowOpacity})`,
          transition: `all ${animationDuration}s ease`,
          border: `1px solid ${accentColor}20`,
        },
        children: [
          /*#__PURE__*/ _jsx("button", {
            onClick: togglePlay,
            style: {
              width: buttonSize,
              height: buttonSize,
              borderRadius,
              background: accentColor,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: `transform ${animationDuration}s ease, box-shadow ${animationDuration}s ease`,
              boxShadow: isPlaying ? `0 0 20px ${accentColor}60` : "none",
            },
            onMouseEnter: (e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.transform = "scale(1)";
            },
            "aria-label": isPlaying ? "Pause" : "Play",
            children: isPlaying
              ? /*#__PURE__*/ _jsx(PauseIcon, {
                  color: backgroundColor,
                  size: buttonSize * 0.35,
                })
              : /*#__PURE__*/ _jsx(PlayIcon, {
                  color: backgroundColor,
                  size: buttonSize * 0.4,
                }),
          }),
          isExpanded &&
            /*#__PURE__*/ _jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 16,
                animation: `fadeIn ${animationDuration}s ease`,
              },
              children: [
                showTime &&
                  /*#__PURE__*/ _jsxs("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      minWidth: 70,
                    },
                    children: [
                      /*#__PURE__*/ _jsx("span", {
                        style: {
                          fontSize: 13,
                          fontWeight: 500,
                          color: primaryColor,
                          letterSpacing: "0.02em",
                        },
                        children: formatTime(currentTime),
                      }),
                      /*#__PURE__*/ _jsx("span", {
                        style: {
                          fontSize: 10,
                          color: `${primaryColor}60`,
                          marginTop: 2,
                        },
                        children: formatTime(duration),
                      }),
                    ],
                  }),
                showVolume &&
                  /*#__PURE__*/ _jsxs("div", {
                    style: { display: "flex", alignItems: "center", gap: 8 },
                    children: [
                      /*#__PURE__*/ _jsx(VolumeIcon, {
                        color: primaryColor,
                        size: 16,
                      }),
                      /*#__PURE__*/ _jsx("input", {
                        type: "range",
                        min: "0",
                        max: "1",
                        step: "0.01",
                        value: currentVolume,
                        onChange: handleVolumeChange,
                        style: {
                          width: 80,
                          height: 4,
                          WebkitAppearance: "none",
                          appearance: "none",
                          background: `${accentColor}30`,
                          borderRadius: 2,
                          cursor: "pointer",
                          outline: "none",
                        },
                        "aria-label": "Volume",
                      }),
                    ],
                  }),
              ],
            }),
          /*#__PURE__*/ _jsx("button", {
            onClick: toggleExpand,
            style: {
              width: 32,
              height: 32,
              borderRadius: 16,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginLeft: isExpanded ? 0 : -8,
              opacity: isExpanded ? 1 : 0.6,
              transition: `all ${animationDuration}s ease`,
            },
            "aria-label": isExpanded ? "Collapse" : "Expand",
            children: /*#__PURE__*/ _jsx(ChevronIcon, {
              color: primaryColor,
              size: 16,
              direction: isExpanded ? "right" : "left",
            }),
          }),
        ],
      }),
      isPlaying &&
        isExpanded &&
        /*#__PURE__*/ _jsx("div", {
          style: {
            position: "absolute",
            top: -8,
            right: -8,
            width: 16,
            height: 16,
            borderRadius: 8,
            background: accentColor,
            animation: "pulse 2s infinite",
          },
        }),
      /*#__PURE__*/ _jsx("style", {
        children: `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateX(-10px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(0.8); opacity: 0.7; }
                }
                input[type="range"]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background: ${accentColor};
                    cursor: pointer;
                    transition: transform 0.2s ease;
                }
                input[type="range"]::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                }
                input[type="range"]::-moz-range-thumb {
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background: ${accentColor};
                    cursor: pointer;
                    border: none;
                    transition: transform 0.2s ease;
                }
                input[type="range"]::-moz-range-thumb:hover {
                    transform: scale(1.2);
                }
            `,
      }),
    ],
  });
} // Icon Components
function PlayIcon({ color, size }) {
  return /*#__PURE__*/ _jsx("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    style: { marginLeft: 2 },
    children: /*#__PURE__*/ _jsx("path", { d: "M8 5v14l11-7z" }),
  });
}
function PauseIcon({ color, size }) {
  return /*#__PURE__*/ _jsx("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    children: /*#__PURE__*/ _jsx("path", {
      d: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
    }),
  });
}
function VolumeIcon({ color, size }) {
  return /*#__PURE__*/ _jsx("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    children: /*#__PURE__*/ _jsx("path", {
      d: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
    }),
  });
}
function ChevronIcon({ color, size, direction }) {
  const rotation = direction === "right" ? 0 : 180;
  return /*#__PURE__*/ _jsx("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    style: {
      transform: `rotate(${rotation}deg)`,
      transition: "transform 0.3s ease",
    },
    children: /*#__PURE__*/ _jsx("path", {
      d: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    }),
  });
}
addPropertyControls(FloatingMusicPlayer, {
  useLink: {
    type: ControlType.Boolean,
    title: "Source Type",
    defaultValue: false,
    enabledTitle: "Link",
    disabledTitle: "File",
  },
  audioUrl: {
    type: ControlType.File,
    title: "Audio File",
    allowedFileTypes: ["mp3", "wav", "ogg", "m4a"],
    hidden: ({ useLink }) => useLink,
  },
  audioLink: {
    type: ControlType.Link,
    title: "Audio URL",
    defaultValue: "",
    hidden: ({ useLink }) => !useLink,
  },
  autoplay: {
    type: ControlType.Boolean,
    title: "Autoplay",
    defaultValue: false,
    enabledTitle: "On",
    disabledTitle: "Off",
  },
  showTime: {
    type: ControlType.Boolean,
    title: "Show Time",
    defaultValue: true,
    enabledTitle: "Show",
    disabledTitle: "Hide",
  },
  showVolume: {
    type: ControlType.Boolean,
    title: "Show Volume",
    defaultValue: true,
    enabledTitle: "Show",
    disabledTitle: "Hide",
  },
  volume: {
    type: ControlType.Number,
    title: "Default Volume",
    defaultValue: 0.7,
    min: 0,
    max: 1,
    step: 0.1,
  },
  primaryColor: {
    type: ControlType.Color,
    title: "Primary Color",
    defaultValue: "#1a1a1a",
  },
  accentColor: {
    type: ControlType.Color,
    title: "Accent Color",
    defaultValue: "#c9a962",
  },
  backgroundColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "#ffffff",
  },
  buttonSize: {
    type: ControlType.Number,
    title: "Button Size",
    defaultValue: 56,
    min: 40,
    max: 80,
    step: 2,
    unit: "px",
  },
  borderRadius: {
    type: ControlType.Number,
    title: "Border Radius",
    defaultValue: 28,
    min: 0,
    max: 40,
    step: 2,
    unit: "px",
  },
  shadowOpacity: {
    type: ControlType.Number,
    title: "Shadow Opacity",
    defaultValue: 0.15,
    min: 0,
    max: 0.5,
    step: 0.05,
  },
  animationDuration: {
    type: ControlType.Number,
    title: "Animation Duration",
    defaultValue: 0.3,
    min: 0.1,
    max: 1,
    step: 0.1,
    unit: "s",
  },
  storageKey: {
    type: ControlType.String,
    title: "Storage Key",
    defaultValue: "musicPlayerState",
    placeholder: "Unique key for localStorage",
  },
});
FloatingMusicPlayer.displayName = "Floating Music Player";
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "FloatingMusicPlayer",
      slots: [],
      annotations: {
        framerSupportedLayoutWidth: "fixed",
        framerContractVersion: "1",
        framerSupportedLayoutHeight: "fixed",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./FloatingMusicPlayer.map

