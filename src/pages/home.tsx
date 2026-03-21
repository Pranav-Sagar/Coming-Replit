import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import logoMark from "../assets/CRG_Logo_Pictorial_Mark_TBG_1773945648246.png";

const BRAND = {
  primary: "#132436",
  secondaryBlue: "#114A65",
  secondaryRed: "#EF4E3C",
  supportingCream: "#F8F8EE",
  supportingGray: "#B3B3B3",
};

const FULL_TEXT = "CUBER";  
const TYPING_SPEED = 80;
const RESTART_DELAY = 2500;

function useTypewriter(text: string, speed: number, restartDelay: number, enabled: boolean) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setDisplayed("");
      setDone(false);
      return;
    }

    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    function type() {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        setDone(i === text.length);
        i++;
        timeout = setTimeout(type, speed);
      } else {
        timeout = setTimeout(() => {
          i = 0;
          setDone(false);
          setDisplayed("");
          type();
        }, restartDelay);
      }
    }

    type();
    return () => clearTimeout(timeout);
  }, [enabled, text, speed, restartDelay]);

  return { displayed, done };
}

export function HeroScrollDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  const [logoVisible, setLogoVisible] = useState(false);
  const [typingEnabled, setTypingEnabled] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.2) {
      setLogoVisible(true);
      if (!typingEnabled) {
        typingTimerRef.current = setTimeout(() => setTypingEnabled(true), 350);
      }
    } else {
      setLogoVisible(false);
      setTypingEnabled(false);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    }
  });

  const { displayed: typed, done: typingDone } = useTypewriter(
    FULL_TEXT, TYPING_SPEED, RESTART_DELAY, typingEnabled
  );
  const cubeChars = typed.slice(0, 4);
  const rChar = typed.slice(4);

  return (
    <div
      ref={containerRef}
      className="flex flex-col overflow-hidden pb-[100px] pt-[200px] min-h-screen"
      style={{ background: `linear-gradient(160deg, ${BRAND.primary} 60%, ${BRAND.secondaryBlue} 100%)` }}
    >
      <ContainerScroll
        titleComponent={
          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >

            <h1
              className="text-4xl md:text-6xl font-bold leading-none"
              style={{ color: BRAND.supportingCream }}
            >
              Coming <span style={{ color: BRAND.secondaryRed }}>Soon</span>
            </h1>
          </motion.div>
        }
      >
        <div
          className="h-full flex flex-col items-center justify-center gap-4 p-8 pb-20 rounded-2xl"
          style={{ background: BRAND.supportingCream }}
        >
          <motion.img
            src={logoMark}
            alt="CubeR Pictorial Mark"
            className="w-80 h-80 object-contain"
            animate={logoVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />

          <div
            className="flex items-baseline leading-none h-[96px]"
            style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em" }}
          >
            <span className="text-8xl font-black" style={{ color: BRAND.primary }}>{cubeChars}</span>
            <span className="text-8xl font-black" style={{ color: BRAND.secondaryRed }}>{rChar}</span>
            {typingEnabled && !typingDone && (
              <motion.span
                className="text-8xl font-black ml-0.5"
                style={{ color: BRAND.primary, display: "inline-block", lineHeight: 1 }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
              >
                |
              </motion.span>
            )}
          </div>

          <div className="h-7 flex items-center">
            <AnimatePresence>
             {typingDone && (
  <motion.div
    className="flex flex-col items-center"
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 6 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    <p
      className="text-base tracking-widest font-light"
      style={{ color: BRAND.supportingGray }}
    >
      BUILD &nbsp;|&nbsp; SCALE &nbsp;|&nbsp; LEAD
    </p>

    <p
      className="text-sm tracking-wide font-light mt-3"
      style={{ color: BRAND.supportingGray }}
    >
      hello@cubergroup.com
    </p>
  </motion.div>
)}
            </AnimatePresence>
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}
