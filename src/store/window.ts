import { useSyncExternalStore } from "react";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "../constants";

let globalWindows = { ...WINDOW_CONFIG };
let globalNextZIndex = INITIAL_Z_INDEX + 1;
let listeners: Array<() => void> = [];

const emitChange = () => listeners.forEach(fn => fn());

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

export function useWindowStore() {
  const state = useSyncExternalStore(
    (listener) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
    () => globalWindows
  );

  return { windows: state, ...windowActions };
}