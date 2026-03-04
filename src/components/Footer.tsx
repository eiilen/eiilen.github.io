import { useEffect, useRef, useState } from "react";
import { buwu } from "../assets/audios";
import { huachengGif, huachengUmbrella } from "../assets/images"
import { social } from "../constants";
import { useMute } from "../hooks/useMute";
import useSound from "use-sound";

import waterDripSfx from "../assets/sounds/water_drip_001.mp3"
import clickSfx from "../assets/sounds/mouse_click.mp3"
import { useSoundController } from "../hooks/useSoundController";

const Footer = () => {
    const audioRef = useRef(new Audio(buwu));
    const [isPlayingMusic, setIsPlayingMusic] = useState(false);

    const [water] = useSound(waterDripSfx, {volume: 0.2});
    const [click] = useSound(clickSfx, {volume: 0.4});
    const mute = useMute();
    const { playSound } = useSoundController();

useEffect(() => {
  const audio = audioRef.current;
  
  audio.loop = true;
  audio.muted = mute;
  audio.volume = 0.2;

  if (mute && isPlayingMusic) {
    setIsPlayingMusic(false);
  }

  if (isPlayingMusic && !mute) {
    audio.play().catch((err) => {
      console.warn("Playback prevented by browser autoplay policy:", err);
    });
  } else {
    audio.pause();
  }

  return () => audio.pause();
}, [isPlayingMusic, mute]);

  const handleHover = () => playSound(water)
  const handleClick = (link: string) => {
    playSound(click)
    window.open(`${link}`, '_blank')
  }
  return (
    <footer className="fixed pointer-events-none bottom-0 w-full h-32 z-50 flex flex-col items-center justify-end pb-2">
  
        <div className="pointer-events-auto right-5 bottom-1 absolute">
            <button onMouseOver={() => handleHover()}
            onClick={() => setIsPlayingMusic(p => !p)} 
            className="group relative cursor-pointer transition-all duration-300 hover:-translate-y-2"
            >
            <img src={!isPlayingMusic ? huachengUmbrella : huachengGif} alt="hua cheng" 
                className="w-24 h-24 object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]" />
            
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-[10px] px-2 py-1 rounded-full whitespace-nowrap">
                {mute ? "System Muted" : isPlayingMusic ? "Listening..." : "Play Music?"}
            </div>
            </button>
        </div>

        {/* <div className="pointer-events-auto flex items-center gap-2 px-3 py-2 bg-white/70 dark:bg-black/50 backdrop-blur-md border-2 border-black dark:border-white/20 rounded-2xl shadow-[0_8px_0_0_rgba(0,0,0,1)] dark:shadow-[0_8px_0_0_rgba(255,255,255,0.1)] mb-6"> */}
        {/* <div className="pointer-events-auto flex items-center gap-2 px-3 py-2 bg-white/70 dark:bg-black/50 backdrop-blur-md border-2 border-primary dark:border-white/20 rounded-2xl shadow-[0_5px_0_0_#00000026] dark:shadow-[0_5px_0_0_rgba(255,255,255,0.1)] mb-6">
            {social.filter((it) => it.id !== 4).map((item) => (
            <button onClick={() => window.open(`${item.link}`, '_blank')}
                key={item.id} 
                className="relative flex items-center justify-center h-12 w-12 rounded-xl transition-all duration-200 hover:bg-white dark:hover:bg-white/10 hover:-translate-y-1 active:scale-90"
            >
                <i className={`${item.icon} text-2xl`}></i>
                
                <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs px-2 py-1 rounded">
                {item.name}
                </span>
            </button>
            ))}
        </div> */}
        <div className="pointer-events-auto flex items-center gap-1 px-3">
            {social.filter((it) => it.id !== 4).map((item) => (
            <button  key={item.id} onClick={() => handleClick(item.link)}
                className="relative flex items-center justify-center h-12 w-12 rounded-xl transition-all duration-200 hover:-translate-y-1 active:scale-90">
                <i className={`${item.icon} text-4xl`}></i>
            </button>
            ))}
        </div>
        
        <div className="text-sm uppercase tracking-widest">
            © 2026 Ilen Vin
        </div>
    </footer>
  )
}

export default Footer