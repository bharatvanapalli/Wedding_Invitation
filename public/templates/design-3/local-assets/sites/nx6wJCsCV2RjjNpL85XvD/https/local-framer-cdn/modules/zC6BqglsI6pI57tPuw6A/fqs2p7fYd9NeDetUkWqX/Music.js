import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef, startTransition } from "react";
import { motion, useAnimation } from "framer-motion";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
/**
 * @framerIntrinsicWidth 300
 * @framerIntrinsicHeight 300
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */ export default function DiscPlayer(props) {
  const {
    playlist = [
      {
        audioFile:
          "/templates/design-3/local-assets/assets/8w3IUatLX9a5JVJ6XPCVuHi94.mp3",
        title: "Track 1",
        image: {
          src: "/templates/design-3/customer-images/image-10.jpg",
          alt: "Track 1 Cover",
        },
      },
    ],
    playMode = "sequential",
    backgroundColor = "#FFFFFF",
    discColor = "#333333",
    needleDotColor = "#FF5588",
    autoplay = false,
    loop = false,
    style,
  } = props;
  const isStatic = useIsStaticRenderer();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const audioRef = useRef(null);
  const discControls = useAnimation();
  const needleControls = useAnimation();
  const discRotationRef = useRef(0); // 一次性解锁监听是否已挂载
  const unlockAttachedRef = useRef(false);
  const currentTrack = playlist[currentTrackIndex] || playlist[0];
  const getNextTrackIndex = () => {
    if (playMode === "random") {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * playlist.length);
      } while (nextIndex === currentTrackIndex && playlist.length > 1);
      return nextIndex;
    } else {
      return (currentTrackIndex + 1) % playlist.length;
    }
  };
  const getPreviousTrackIndex = () => {
    if (playMode === "random") {
      let prevIndex;
      do {
        prevIndex = Math.floor(Math.random() * playlist.length);
      } while (prevIndex === currentTrackIndex && playlist.length > 1);
      return prevIndex;
    } else {
      return currentTrackIndex === 0
        ? playlist.length - 1
        : currentTrackIndex - 1;
    }
  };
  const playNextTrack = () => {
    const nextIndex = getNextTrackIndex();
    startTransition(() => {
      setCurrentTrackIndex(nextIndex);
      setIsPlaying(true);
    });
  };
  const playPreviousTrack = () => {
    const prevIndex = getPreviousTrackIndex();
    startTransition(() => {
      setCurrentTrackIndex(prevIndex);
      setIsPlaying(true);
    });
  }; // 一次性解锁：任意 Pointer/Key 手势到来时尝试播放并记住授权
  const setupOneTimeUnlock = () => {
    if (typeof window === "undefined" || unlockAttachedRef.current) return;
    const unlock = async () => {
      try {
        setHasUserInteracted(true);
        await audioRef.current?.play();
        window.localStorage.setItem("audioUnlocked", "1");
      } catch {
        // 仍失败则保持监听由下一次交互再试
      } finally {
        window.removeEventListener("pointerdown", unlock, true);
        window.removeEventListener("keydown", unlock, true);
        unlockAttachedRef.current = false;
      }
    };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("keydown", unlock, true);
    unlockAttachedRef.current = true;
  };
  useEffect(() => {
    if (isStatic) return;
    const handleAudioPlay = () => {
      startTransition(() => setIsPlaying(true));
    };
    const handleAudioPause = () => {
      startTransition(() => setIsPlaying(false));
    };
    const handleAudioEnded = () => {
      if (loop) {
        const nextIndex = getNextTrackIndex();
        startTransition(() => {
          setCurrentTrackIndex(nextIndex);
          setIsPlaying(true);
        });
      } else {
        if (currentTrackIndex < playlist.length - 1) {
          const nextIndex = getNextTrackIndex();
          startTransition(() => {
            setCurrentTrackIndex(nextIndex);
            setIsPlaying(true);
          });
        } else {
          startTransition(() => setIsPlaying(false));
        }
      }
    };
    const handleAudioLoaded = async () => {
      setAudioLoaded(true);
      const unlocked =
        typeof window !== "undefined" &&
        window.localStorage.getItem("audioUnlocked") === "1";
      const canTryAutoplay =
        autoplay &&
        (hasUserInteracted ||
          (typeof window !== "undefined" &&
            window.location.hostname.includes("framer")) ||
          unlocked);
      if (!canTryAutoplay || !audioRef.current) return;
      if (!audioRef.current.paused) return;
      try {
        await audioRef.current.play();
      } catch {
        // Chrome NotAllowedError：需要用户手势，挂一次性解锁
        setupOneTimeUnlock();
      }
    };
    const handleAudioError = (e) => {
      console.error("Audio loading error:", e);
      setAudioLoaded(false);
    }; // 清理旧的 audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeEventListener("ended", handleAudioEnded);
      audioRef.current.removeEventListener("loadeddata", handleAudioLoaded);
      audioRef.current.removeEventListener("error", handleAudioError);
      audioRef.current.removeEventListener("play", handleAudioPlay);
      audioRef.current.removeEventListener("pause", handleAudioPause);
    } // 新建 audio
    audioRef.current = new Audio();
    audioRef.current.preload = "metadata";
    audioRef.current.src = currentTrack.audioFile;
    audioRef.current.addEventListener("ended", handleAudioEnded);
    audioRef.current.addEventListener("loadeddata", handleAudioLoaded);
    audioRef.current.addEventListener("error", handleAudioError);
    audioRef.current.addEventListener("play", handleAudioPlay);
    audioRef.current.addEventListener("pause", handleAudioPause);
    audioRef.current.load();
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeEventListener("ended", handleAudioEnded);
        audioRef.current.removeEventListener("loadeddata", handleAudioLoaded);
        audioRef.current.removeEventListener("error", handleAudioError);
        audioRef.current.removeEventListener("play", handleAudioPlay);
        audioRef.current.removeEventListener("pause", handleAudioPause);
        audioRef.current.src = "";
      }
    }; // 保持修复：不要把 hasUserInteracted 放进依赖，避免首次点击重建音频顶掉暂停
  }, [
    currentTrack.audioFile,
    currentTrackIndex,
    playlist.length,
    autoplay,
    loop,
    isStatic,
  ]);
  const togglePlayback = async () => {
    if (!audioRef.current || !audioLoaded) return;
    if (!hasUserInteracted) setHasUserInteracted(true);
    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
        if (typeof window !== "undefined") {
          window.localStorage.setItem("audioUnlocked", "1");
        }
      }
    } catch (error) {
      console.error("Audio playback error:", error); // 如果连主动点击也失败，继续挂一次性解锁（某些环境需要键盘手势等）
      setupOneTimeUnlock();
    }
  }; // Disc rotation animation
  useEffect(() => {
    if (isStatic) return;
    if (isPlaying) {
      discControls.start({
        rotate: [discRotationRef.current, discRotationRef.current + 360],
        transition: {
          duration: 3,
          ease: "linear",
          repeat: Infinity,
          onUpdate: (latest) => {
            discRotationRef.current = latest % 360;
          },
        },
      });
    } else {
      discControls.stop();
    }
  }, [isPlaying, discControls, isStatic]); // Needle animation
  useEffect(() => {
    if (isStatic) return;
    if (isPlaying) {
      needleControls.start({
        rotate: -5,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    } else {
      needleControls.start({
        rotate: 15,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    }
  }, [isPlaying, needleControls, isStatic]);
  return /*#__PURE__*/ _jsx("div", {
    style: {
      position: "relative",
      backgroundColor,
      borderRadius: 24,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 24, // 新增：卡片级柔和投影
      boxShadow:
        "0 1px 2px rgba(0,0,0,.06), 0 6px 12px rgba(0,0,0,.06), 0 12px 24px rgba(0,0,0,.05)",
      ...style,
    },
    onPointerDown: () => {
      if (!hasUserInteracted) setHasUserInteracted(true);
    },
    children: /*#__PURE__*/ _jsxs("div", {
      style: {
        position: "relative",
        width: "80%",
        aspectRatio: "1",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
      children: [
        /*#__PURE__*/ _jsx("div", {
          "aria-hidden": true,
          style: {
            position: "absolute",
            bottom: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "70%",
            height: "10%",
            borderRadius: "50%",
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,.18) 0%, rgba(0,0,0,.08) 35%, rgba(0,0,0,0) 70%)",
            filter: "blur(6px)",
            pointerEvents: "none",
            zIndex: 1,
          },
        }),
        /*#__PURE__*/ _jsxs(motion.div, {
          animate: discControls,
          initial: { rotate: 0 },
          style: {
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            backgroundColor: discColor,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            backgroundImage: currentTrack.image
              ? `url(${currentTrack.image.src})`
              : "none",
            backgroundSize: "cover",
            backgroundPosition: "center", // 新增：唱片本体柔和投影
            filter:
              "drop-shadow(0 8px 12px rgba(0,0,0,.12)) drop-shadow(0 2px 3px rgba(0,0,0,.08))",
            zIndex: 2,
          },
          onClick: togglePlayback,
          role: "button",
          "aria-pressed": isPlaying,
          "aria-label": `${isPlaying ? "暂停" : "播放"}: ${currentTrack.title}`,
          tabIndex: 0,
          onKeyDown: (e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              togglePlayback();
            }
          },
          children: [
            /*#__PURE__*/ _jsx("div", {
              style: {
                width: "30%",
                height: "30%",
                borderRadius: "50%",
                background: `radial-gradient(circle, #888888 0%, ${discColor} 70%)`,
                boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.5)",
              },
            }),
            /*#__PURE__*/ _jsx("div", {
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 50%, transparent 100%)",
                pointerEvents: "none",
              },
            }),
            Array.from({ length: 8 }, (_, i) =>
              /*#__PURE__*/ _jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: `${85 - i * 10}%`,
                    height: `${85 - i * 10}%`,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "50%",
                    border: "1px solid rgba(0, 0, 0, 0.2)",
                  },
                },
                i
              )
            ),
          ],
        }),
        /*#__PURE__*/ _jsx("div", {
          style: {
            position: "absolute",
            top: "10%",
            right: "-5%",
            width: "35%",
            height: "10%",
            transformOrigin: "right center",
            zIndex: 10,
          },
          children: /*#__PURE__*/ _jsxs(motion.div, {
            animate: needleControls,
            initial: { rotate: 15 },
            style: {
              position: "relative",
              width: "100%",
              height: "100%",
              transformOrigin: "right center",
            },
            children: [
              /*#__PURE__*/ _jsx("div", {
                style: {
                  position: "absolute",
                  right: 0,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  backgroundColor: "#888",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
                },
              }),
              /*#__PURE__*/ _jsx("div", {
                style: {
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "90%",
                  height: 4,
                  backgroundColor: "#888",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
                },
              }),
              /*#__PURE__*/ _jsx("div", {
                style: {
                  position: "absolute",
                  left: -5,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: needleDotColor,
                },
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
addPropertyControls(DiscPlayer, {
  playlist: {
    type: ControlType.Array,
    title: "Playlist",
    control: {
      type: ControlType.Object,
      controls: {
        audioFile: {
          type: ControlType.File,
          title: "Audio File",
          allowedFileTypes: ["mp3", "wav", "ogg"],
        },
        title: {
          type: ControlType.String,
          title: "Track Title",
          defaultValue: "Track",
        },
        image: { type: ControlType.ResponsiveImage, title: "Cover Image" },
      },
    },
    defaultValue: [
      {
        audioFile:
          "/templates/design-3/local-assets/assets/8w3IUatLX9a5JVJ6XPCVuHi94.mp3",
        title: "Track 1",
        image: {
          src: "/templates/design-3/customer-images/image-10.jpg",
          alt: "Track 1 Cover",
        },
      },
    ],
    maxCount: 10,
  },
  playMode: {
    type: ControlType.Enum,
    title: "Play Mode",
    options: ["sequential", "random"],
    optionTitles: ["Sequential", "Random"],
    defaultValue: "sequential",
    displaySegmentedControl: true,
  },
  autoplay: {
    type: ControlType.Boolean,
    title: "Autoplay",
    defaultValue: false,
    enabledTitle: "On",
    disabledTitle: "Off",
  },
  loop: {
    type: ControlType.Boolean,
    title: "Loop",
    defaultValue: false,
    enabledTitle: "On",
    disabledTitle: "Off",
  },
  backgroundColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "#FFFFFF",
  },
  discColor: {
    type: ControlType.Color,
    title: "Disc Color",
    defaultValue: "#333333",
  },
  needleDotColor: {
    type: ControlType.Color,
    title: "Needle Dot Color",
    defaultValue: "#FF5588",
  },
});
export const __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "DiscPlayer",
      slots: [],
      annotations: {
        framerSupportedLayoutWidth: "fixed",
        framerSupportedLayoutHeight: "fixed",
        framerIntrinsicWidth: "300",
        framerIntrinsicHeight: "300",
        framerContractVersion: "1",
      },
    },
    __FramerMetadata__: { type: "variable" },
  },
};
//# sourceMappingURL=./Music.map
