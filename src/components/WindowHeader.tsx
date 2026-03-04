import { useWindowStore } from "../store/window";

import clickSfx from "../assets/sounds/mouse_click.mp3"
import useSound from "use-sound";
import { useSoundController } from "../hooks/useSoundController";

const WindowHeader = ({ target, title }: { target: string; title: string }) => {
  const { closeWindow } = useWindowStore() as any
  const [click] = useSound(clickSfx, {volume: 0.4});
  const { playSound } = useSoundController();

  const handleClose = (target: string) => {
    playSound(click);
    closeWindow(target)
  } 
  return (
    <div className="rounded-t-lg cursor-default flex items-center bg-linear-to-br from-secondary to-primary dark:from-dark-secondary dark:to-dark-primary border-x-2 border-t-2 dark:border-x-2 dark:border-t-2 text-white text-xl top-0 left-0 px-6 py-3">
        <div className="flex gap-1 text-sm">
            <span>🤍</span>
            <span>🤍</span>
            <span>🤍</span>
        </div>
        <div className="flex ml-2 grow flex-row justify-between">{title}</div>
        <div className="hover:cursor-pointer hover:scale-110" onClick={() => handleClose(target)}>[x]</div>
    </div>
  )
}

export default WindowHeader