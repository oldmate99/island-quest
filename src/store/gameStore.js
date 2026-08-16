import { create } from "zustand";
import { WORLD } from "../game-config.js";

export const useGameStore = create((set, get) => ({
  status: "playing",
  collected: 0,
  collectedIds: {},
  startedAt: null,
  elapsed: 0,
  spawnNonce: 0,

  collect(id) {
    const state = get();
    if (state.status !== "playing" || state.collectedIds[id]) return;
    const collected = state.collected + 1;
    set({
      collected,
      collectedIds: { ...state.collectedIds, [id]: true },
    });
  },

  tick(now) {
    const state = get();
    if (state.status !== "playing") return;
    const startedAt = state.startedAt ?? now;
    set({ startedAt, elapsed: (now - startedAt) / 1000 });
  },

  win() {
    if (get().status === "won") return;
    set({ status: "won" });
  },

  respawn() {
    set((state) => ({ spawnNonce: state.spawnNonce + 1 }));
  },

  restart() {
    set({
      status: "playing",
      collected: 0,
      collectedIds: {},
      startedAt: performance.now(),
      elapsed: 0,
      spawnNonce: get().spawnNonce + 1,
    });
  },

  crystalsNeeded() {
    return WORLD.crystalsToWin;
  },
}));
