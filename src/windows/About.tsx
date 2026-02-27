import WindowHeader from '../components/WindowHeader'
import WindowWrapper from '../hoc/WindowWrapper'
import { pfp } from '../assets/images'

const About = () => {
  return (
    <>
      {/* <div id="window-header"> */}
        <WindowHeader target="about" title="about" />
      {/* </div> */}

      {/* <div className="cursor-default flex flex-col bg-white/95 dark:bg-black/95 border-white border-2 rounded-b-xl m-0 shadow-flat w-full h-(--window-height)"> */}
      <div className="cursor-default flex flex-col items-start bg-white/95 dark:bg-black/85 border-2 border-white rounded-b-xl m-0 shadow-flat w-full h-(--window-height)">
          <div className="pt-6 p-4 flex flex-col items-center md:flex-row md:pl-15 md:p-8">
            <img src={pfp} className="rounded-full w-44 h-44 duration-250 hover:scale-105" />
            {/* <p className="text-center font-medium font-body text-6xl">hi! <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-indigo-300 to-pink-500">i’m ilen</span></p> */}
            <div className="md:pl-9">
              <div className="text-5xl font-bold text-primary mt-4 text-center md:text-left text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-indigo-300 to-pink-500">Ilen Vin</div>
              <div className="text-base md:text-lg text-center md:text-left md:pl-1">KH-based frontend developer</div>
            </div>
          </div>

          <div className="pt-5 pb-10 md:pb-20 px-5 md:px-12 w-full h-full overflow-y-auto text-base md:text-xl/9">
            <div className="pb-3">hi! i'm ilen, a web developer. i...</div>

            <span className="font-semibold text-xl md:text-2xl">EDUCATION</span>
            <div className="my-2 border-l-4 pl-3 border-gray-lightest">
              <p className="md:pt-3 text-base md:text-xl/4">Bachelor of Science in Computer Science</p>
              <span className="text-sm/6 text-gray-light">(GRADUATED CUM LAUDE 2022)</span>
            </div>
          </div>
        </div>
    </>
  )
}

const AboutWindow = WindowWrapper(About, "about")

export default AboutWindow