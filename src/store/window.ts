import { useSyncExternalStore } from "react";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "../constants";

// 1. Move state OUTSIDE the hook so it is global
let globalWindows = { ...WINDOW_CONFIG };
let globalNextZIndex = INITIAL_Z_INDEX + 1;
let listeners: Array<() => void> = [];

const emitChange = () => listeners.forEach(fn => fn());

// 2. The Logic (The "incorrect" part you had, now updating global variables)
export const windowActions = {
  openWindow: (key: string, data = null) => {
    const win = globalWindows[key];
    if (!win) return;

    globalWindows = {
      ...globalWindows,
      [key]: {
        ...win,
        isOpen: true,
        zIndex: globalNextZIndex,
        data: data ?? win.data,
      },
    };
    globalNextZIndex++;
    emitChange();
  },

  closeWindow: (key: string) => {
    const win = globalWindows[key];
    if (!win) return;

    globalWindows = {
      ...globalWindows,
      [key]: { ...win, isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    };
    emitChange();
  },

  focusWindow: (key: string) => {
    const win = globalWindows[key];
    if (!win) return;

    globalWindows = {
      ...globalWindows,
      [key]: { ...win, zIndex: globalNextZIndex },
    };
    globalNextZIndex++;
    emitChange();
  }
};

// 3. The Hook that components actually use
export function useWindowStore() {
  const state = useSyncExternalStore(
    (listener) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
    () => globalWindows // Snapshot of current state
  );

  return { windows: state, ...windowActions };
}