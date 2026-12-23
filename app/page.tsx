"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/Button";
import { safeBottom } from "@/lib/safe-area";
import bgCarwash from "../assets/images/bg-carwash.jpg";

// Timeline from the Figma prototype (A0 → A0b smart-animate, A0b → A1 dissolve).
const A0_TO_A0B_DELAY_MS = 400;
const A0_TO_A0B_DURATION_MS = 1100;
const A0B_HOLD_MS = 1600;
const DISSOLVE_MS = 400;

// Figma frame reference: 402×874, logo centered at ~46.9% from the top.
const DESIGN_WIDTH = 402;
const LOGO_WIDTH = 261;
const LOGO_HEIGHT = 229.68;
const LOGO_START_SCALE = 160 / LOGO_WIDTH;
const TRACK_WIDTH = 120;
const TRACK_HEIGHT = 4;
const TRACK_BOTTOM_FRACTION = 0.126;

export default function SplashScreen() {
  const router = useRouter();
  const [viewportWidth, setViewportWidth] = useState(DESIGN_WIDTH);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [grown, setGrown] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [introDuration, setIntroDuration] = useState(A0_TO_A0B_DURATION_MS);

  useEffect(() => {
    const updateSize = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setIntroDuration(0);
      setGrown(true);
      setShowWelcome(true);
      return;
    }

    const t1 = setTimeout(() => setGrown(true), A0_TO_A0B_DELAY_MS);
    const t2 = setTimeout(() => setShowWelcome(true), A0_TO_A0B_DELAY_MS + A0_TO_A0B_DURATION_MS + A0B_HOLD_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const scale = viewportWidth / DESIGN_WIDTH;

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-secondary">
      <Image src={bgCarwash} alt="" fill priority className="object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,31,61,0.72) 0%, rgba(15,31,61,0.78) 50%, rgba(15,31,61,0.9) 100%)",
        }}
      />

      {/* A0 / A0b — intro layer: logo grows in, progress bar fills. */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity ease-linear"
        style={{ opacity: showWelcome ? 0 : 1, transitionDuration: `${DISSOLVE_MS}ms` }}
      >
        <div
          style={{
            position: "absolute",
            top: "46.9%",
            left: "50%",
            width: LOGO_WIDTH * scale,
            height: LOGO_HEIGHT * scale,
            marginLeft: -(LOGO_WIDTH * scale) / 2,
            marginTop: -(LOGO_HEIGHT * scale) / 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className="ease-out"
            style={{
              opacity: grown ? 1 : 0,
              transform: `scale(${grown ? 1 : LOGO_START_SCALE})`,
              transitionProperty: "opacity, transform",
              transitionDuration: `${introDuration}ms`,
            }}
          >
            <Logo width={LOGO_WIDTH * scale} height={LOGO_HEIGHT * scale} />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            marginLeft: -(TRACK_WIDTH * scale) / 2,
            bottom: viewportHeight * TRACK_BOTTOM_FRACTION + 0,
            width: TRACK_WIDTH * scale,
            height: TRACK_HEIGHT,
            borderRadius: 2,
            backgroundColor: "#3a4a78",
            overflow: "hidden",
          }}
        >
          <div
            className="h-full ease-out"
            style={{
              borderRadius: 2,
              backgroundColor: "#60a5fa",
              width: grown ? TRACK_WIDTH * scale : 8 * scale,
              transitionProperty: "width",
              transitionDuration: `${introDuration}ms`,
            }}
          />
        </div>
      </div>

      {/* A1 — "Bienvenue": logo + tagline + auth actions. */}
      <div
        className="absolute inset-0 transition-opacity ease-linear"
        style={{ opacity: showWelcome ? 1 : 0, transitionDuration: `${DISSOLVE_MS}ms` }}
      >
        <div
          className="flex h-full flex-col items-center px-[clamp(16px,5vw,20px)]"
          style={{ paddingTop: 220, paddingBottom: safeBottom(40) }}
        >
          <Logo width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          <p className="mt-3 max-w-full text-center text-base text-[#dbebff]">
            Réservez votre lavage en quelques secondes.
          </p>

          <div className="mt-auto flex w-full flex-col gap-3">
            <Button variant="primary" onClick={() => router.push("/login")}>
              Se connecter
            </Button>
            <Button variant="outline" onClick={() => router.push("/signup")}>
              Créer un compte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
