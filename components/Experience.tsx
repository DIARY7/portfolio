"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { robotBus, type Mood } from "@/lib/robotBus";

const Scene = dynamic(() => import("./three/Scene"), {
  ssr: false,
  loading: () => <div className="scene-boot">Initialisation de NOVA…</div>,
});

/**
 * Fixed 3D background + the bridge that feeds DOM events
 * (pointer, scroll, hovered [data-mood] elements, visible section) to the robot.
 */
export default function Experience() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      robotBus.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      robotBus.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      robotBus.scroll = max > 0 ? window.scrollY / max : 0;
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-mood]");
      robotBus.mood = (el?.dataset.mood as Mood) ?? "idle";
    };

    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) robotBus.setSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", onOver);
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div className="scene-layer" aria-hidden="true">
      <Scene />
    </div>
  );
}
