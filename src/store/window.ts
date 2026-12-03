import { useSyncExternalStore } from "react";
import { INITIAL_Z_INDEX, WINDOW_CONFIG, type WindowKey } from "../constants";

let globalWindows = { ...WINDOW_CONFIG };
let globalNextZIndex = INITIAL_Z_INDEX + 1;
let listeners: Array<() => void> = [];

const emitChange = () => listeners.forEach(fn => fn());

export const windowActions = {
  openWindow: (key: WindowKey, data: unknown = null) => {
    const win = globalWindows[key];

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

  closeWindow: (key: WindowKey) => {
    const win = globalWindows[key];

    globalWindows = {
      ...globalWindows,
      [key]: {
        ...win,
        isOpen: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
      },
    };

    emitChange();
  },

  focusWindow: (key: WindowKey) => {
    const win = globalWindows[key];

    globalWindows = {
      ...globalWindows,
      [key]: {
        ...win,
        zIndex: globalNextZIndex,
      },
    };

    globalNextZIndex++;
    emitChange();
  },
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