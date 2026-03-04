// hooks/useSoundController.ts
import { useMute } from "./useMute";

export const useSoundController = () => {
  const isMuted = useMute();

  const playSound = (sfxFunction: () => void) => {
    if (!isMuted) {
      sfxFunction();
    }
  };

  return { playSound, isMuted };
};