import { menus } from "../constants"
import { useLocationStore } from "../store/location"
import { useWindowStore } from "../store/window"

import clickSfx from "../assets/sounds/mouse_click.mp3"
import useSound from "use-sound"
import { useSoundController } from "../hooks/useSoundController"
import { xl9 } from "../assets/images"

const Home = () => {
  const { openWindow, windows } = useWindowStore() as any
  const { setActiveLocation } = useLocationStore() as any

  const [click] = useSound(clickSfx, {volume: 0.4});
  const { playSound } = useSoundController();
  
  const handleClickApp = (app: any) => {
      const window = windows[app.id]
      
      if (!window) return
    
      setActiveLocation(app.id)
      openWindow(app.id)
      playSound(click)
  }
  return (
    <section className="min-h-screen flex items-center">
      {/* Mobile layout */}

      <div className="block md:hidden">
        <div className="hidden flex-col items-center text-center gap-6 px-6 md:hidden">
          <h1>hello! i'm ei</h1>
          <p className="max-w-sm">
            I design and build calm, minimal interfaces.
          </p>
          <button className="px-6 py-3 rounded-full bg-black text-white">
            View work
          </button>
        </div>

        <div className="flex flex-col items-center -mt-18 p-7">
          <h2 className="font-semibold text-xl md:text-2xl mb-3">under construction!</h2>
          <p className="text-center text-base">we are working on mobile view, please visit our website on desktop or turn on desktop view</p>
          <img alt="maintainance" loading="lazy" className="p-6" width="220" height="220" src={xl9} />
        </div>

        <div role="alert" className="fixed z-99 bottom-0 p-6 bg-light/80 bg-opacity-80 hidden md:flex justify-between alert alert-horizontal">
          <div>
            <p className="font-bold text-base">hey there!</p>
            <div className="text-xs">just letting you know that this site is best experienced on desktop, some features might be wonky on different devices.</div>
          </div>
          <a href="">
            <button className="cursor-pointer bg-primary text-white font-semibold rounded-md pt-2 pb-3 px-5 hover:opacity-85 hover:drop-shadow-sm active:brightness-97 text-base">okay</button>
          </a>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:grid md:grid-cols-2 items-center w-full px-16">
        {/* <div className="fixed flex mx-auto w-screen h-screen items-center justify-center z-0"> */}

          <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none">
            <div className="pointer-events-auto">
              <div className="rounded-t-lg flex items-center bg-linear-to-br from-secondary to-primary dark:from-dark-secondary dark:to-dark-primary border-x-2 border-t-2 dark:border-x-2 dark:border-t-2 text-white text-xl top-0 left-0 px-6 py-3">
                <div className="flex gap-1 text-sm">
                  <span>🤍</span>
                  <span>🤍</span>
                  <span>🤍</span>
                </div>
                <div className="flex ml-2 grow flex-row justify-between">home</div>
              </div>

              <div className="justify-center items-center flex flex-col bg-white/95 dark:bg-black/65 border-secondary dark:border-white border-2 rounded-b-xl m-0 shadow-flat w-(--window-width) h-(--window-height)">
                <div className="pb-10 text-center">
                  <p className="font-medium text-6xl">hi! <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-indigo-300 to-pink-500">i’m ilen</span></p>
                  <p className="tracking-widest text-lg">developer | part-time chiikawa</p>      
                </div>
                <div className="flex gap-9 items-center">
                  {menus.map((item) => (
                    <div key={item.id} className="flex justify-center">
                        <div className="flex flex-col justify-center items-center">
                          <button type="button" className="w-15 bg-transparent! hover:scale-105 active:scale-90"
                                                  onClick={() => handleClickApp({id: item.id})}>
                              <img src={item.icon} alt={item.name} loading="lazy" />
                              <div className="pt-1">{item.name}</div>
                          </button>
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
        {/* </div> */}
      </div>
    </section>
  )
}

export default Home