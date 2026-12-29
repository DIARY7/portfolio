// Tiny mutable store shared between the DOM and the R3F scene.
// Read every frame inside useFrame, so no React re-render is needed.

export type Mood = "idle" | "happy" | "curious" | "focus";

type Listener = (section: string) => void;

export const robotBus = {
  mood: "idle" as Mood,
  section: "hero",
  pointer: { x: 0, y: 0 },
  scroll: 0,
  listeners: new Set<Listener>(),
  setSection(id: string) {
    if (id === this.section) return;
    this.section = id;
    this.listeners.forEach((l) => l(id));
  },
  subscribe(l: Listener) {
    this.listeners.add(l);
    return () => {
      this.listeners.delete(l);
    };
  },
};
