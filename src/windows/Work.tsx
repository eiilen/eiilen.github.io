import WindowHeader from '../components/WindowHeader'
import { skills, tools } from '../constants'
import WindowWrapper from '../hoc/WindowWrapper'

import noteSfx from "../assets/sounds/note2.mp3"
import useSound from "use-sound"
import { useSoundController } from "../hooks/useSoundController"
import { d_portfolio } from '../assets/images'

const Work = () => {
  const [note] = useSound(noteSfx, {volume: 0.4});
  const { playSound } = useSoundController();

  const handleHover = () => {
      playSound(note)
  }
  return (
    <>
        <WindowHeader target='work' title='work' />
        
        <div className="cursor-default flex flex-col items-start bg-white/95 dark:bg-black/85 border-2 border-secondary dark:border-white rounded-b-xl m-0 shadow-flat w-full h-(--window-height)">
          <div className="pt-6 p-4 md:p-10 overflow-auto w-full h-full overflow-x-hidden">
            <div className="bg-yellow-50/55 text-base p-5 md:p-6 mb-5 rounded-sm"><b>Accepting work offers via my <a href="mailto:ilen8vin@gmail.com" rel="noopener noreferrer">work email!</a></b><br/>I do illustration, animation, web design, and web/app development. :)</div>
          
            <div className="md:columns-2 pt-2 pb-5">
              <div className="md:break-after-column">
                <div className="font-mono font-semibold text-xl md:text-2xl">TOOLS</div>
                  <div className="flex flex-wrap mb-5 md:mb-0">
                    {tools.map((item: any) => (
                      <div key={item?.id} onMouseOver={() => handleHover()} className="m-1 px-2 py-2 whitespace-nowrap text-base bg-white dark:bg-black/85 border border-gray-lightest rounded-md shadow-[0_5px_0_0_#00000026] duration-100 hover:translate-y-0.5">{item?.name}</div>
                    ))}
                  </div>
                </div>
              <div>
              <div className="font-mono font-semibold text-xl md:text-2xl">DEVELOPMENT</div>
                <div className="flex flex-wrap">
                  {skills.map((item: any) => (
                    <div key={item?.id} onMouseOver={() => handleHover()} className="m-1 px-2 py-2 whitespace-nowrap text-base bg-white dark:bg-black/85 border border-gray-lightest rounded-md shadow-[0_5px_0_0_#00000026] duration-100 hover:translate-y-0.5">{item?.name}</div>
                  ))}     
                </div>
              </div>
            </div>

            <hr className="h-px bg-gray-200 dark:opacity-20 mt-4 md:mt-2 border-0 w-full"></hr>

            <div className="mt-6 mb-10 md:mb-0">
              <div className="font-mono font-semibold text-xl md:text-2xl">PROJECTS</div>
              <div>
                <div className="flex flex-col items-center md:items-start md:flex-row">
                  <div className="w-75 h-62.5 py-2 md:py-5 md:pr-7 shrink-0">
                    <img alt="3d portfolio" src={d_portfolio} loading="lazy" width="512" height="512" className="w-full h-full object-cover rounded-lg duration-150 hover:scale-103" />
                  </div>
                  <div className="py-5 flex flex-col items-center w-full">
                    <h2 className="text-primary font-bold text-2xl md:text-(length:--subtitle-size) mb-1 w-full">3D Portfolio</h2>
                    <p className="pt-2 pb-4 text-base md:text-(length:--body-size)">i really love virtual pets and desktop buddies, so i made this idle desktop pond full of my little frog characters :)</p>
                    <a href="https://ei-vin.vercel.app" target="_blank" rel="noopener noreferrer">
                      {/* <button className="cursor-pointer bg-yellow-50/55 text-primary font-semibold rounded-md pt-2 pb-3 px-5
                      hover:opacity-85 hover:drop-shadow-sm active:brightness-97 text-base">see more</button> */}
                      <button className="cursor-pointer bg-primary text-white font-semibold rounded-md pt-2 pb-3 px-5
                          hover:opacity-85 hover:drop-shadow-sm active:brightness-97 text-base">view
                      </button>
                    </a>
                  </div>
                </div>
                <hr className="h-px bg-gray-200 dark:opacity-20 mt-4 md:mt-2 border-0 w-full" />
              </div>
                
              <div>
                <p className="mt-5 text-xl font-semibold">Other dev projects:</p>
                <ul className="py-5 list-disc pl-6 text-lg">
                  <li>This website!</li><li>that's it for now, there are some more projects i'm working on in the background that i'll release soon :)</li>
                </ul>
              </div>

              <div className="mt-2">See more on <a href="https://github.com/eiilen" target="_blank" rel="noopener noreferrer">GitHub</a></div></div>
          </div>
        </div>
    </>
  )
}

const WorkWindow = WindowWrapper(Work, "work")

export default WorkWindow