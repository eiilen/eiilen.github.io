import { useTheme } from '../hooks/useTheme';
import { toggleMute, useMute } from '../hooks/useMute';
import useSound from 'use-sound';

import chimeSfx from '../assets/sounds/chime2.mp3';
import boopSfx from '../assets/sounds/boop.mp3';
import { useSoundController } from '../hooks/useSoundController';

const Nav = () => {
    const { theme, toggleTheme } = useTheme();
    const mute = useMute();

    const [chime] = useSound(chimeSfx, {volume: 0.4});
    const [boop] = useSound(boopSfx, {volume: 0.4});
    const { playSound } = useSoundController();

  const handleToggleTheme = () => {
    playSound(boop);
    toggleTheme();
  }

  const handleToggleMute = () => {
    if (mute) { chime(); }
    toggleMute();
  }
  
  return (
    <nav className="fixed z-30 h-14 p-1 md:p-3 backdrop-blur">
      <i onClick={() => handleToggleTheme()} className={`fa-regular fa-${theme === 'light' ? "sun" : "moon"} fa-xl hover:cursor-pointer duration-200 hover:scale-110 hover:-rotate-20 rotate-0 active:scale-75`}></i>
      <i onClick={() => handleToggleMute()} className={`fa-solid fa-${mute ? "volume-xmark" : "volume-high"} fa-lg ml-4 hover:cursor-pointer duration-200 hover:scale-110 active:scale-75`}></i>
    </nav>
  )
}

export default Nav