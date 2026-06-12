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
    <nav className="p-3">
      {/* <button onClick={() => handleToggleTheme()} className="p-2 duration-250 hover:-rotate-20 rotate-0 hover:scale-110 active:scale-80"> */}
        <i onClick={() => handleToggleTheme()} className={`fa-regular fa-${theme === "light" ? "sun" : "moon"} text-3xl md:text-2xl p-2 duration-250 cursor-pointer hover:-rotate-20 rotate-0 hover:scale-110 active:scale-80`}></i>
      {/* </button> */}
      {/* <button onClick={() => handleToggleMute()} className="p-2 duration-250 hover:scale-110 active:scale-80"> */}
        <i onClick={() => handleToggleMute()} className={`fa-solid fa-${mute ? "volume-xmark" : "volume-high"} text-3xl md:text-2xl cursor-pointer p-2 ml-2 duration-250 hover:scale-110 active:scale-80`}></i>
      {/* </button> */}
    </nav>
  )
}

export default Nav