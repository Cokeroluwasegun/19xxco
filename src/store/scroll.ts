import { create } from "zustand";

type ScrollState = {
  /** 0–1 across the whole document. */
  progress: number;
  /** Index of the current scene section (matches sceneStops). */
  index: number;
  /** 0–1 progress between the current and next section anchor. */
  t: number;
  /** Id of the section nearest the viewport centre. */
  activeSection: string;
  /** 0–4 continuous stage for the process shape morph. */
  processStage: number;
  setWorld: (progress: number, index: number, t: number, activeSection: string) => void;
  setProcessStage: (stage: number) => void;
};

/**
 * Continuous scroll state. The 3D scene reads this with `getState()` inside
 * useFrame, so scrolling never triggers a React re-render of the canvas tree.
 */
export const useScrollStore = create<ScrollState>()((set) => ({
  progress: 0,
  index: 0,
  t: 0,
  activeSection: "hero",
  processStage: 0,
  setWorld: (progress, index, t, activeSection) =>
    set({ progress, index, t, activeSection }),
  setProcessStage: (processStage) => set({ processStage }),
}));
