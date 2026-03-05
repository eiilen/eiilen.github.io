import WindowHeader from '../components/WindowHeader'
import WindowWrapper from '../hoc/WindowWrapper'
import { pfp } from '../assets/images'

const About = () => {
  return (
    <>
      <WindowHeader target="about" title="about" />

      {/* <div className="cursor-default flex flex-col bg-white/95 dark:bg-black/95 border-white border-2 rounded-b-xl m-0 shadow-flat w-full h-(--window-height)"> */}
      <div className="cursor-default flex flex-col items-start bg-white/95 dark:bg-black/85 border-2 border-secondary dark:border-white rounded-b-xl m-0 shadow-flat w-full h-(--window-height)">
          <div className="pt-6 p-4 flex flex-col items-center md:flex-row md:pl-15 md:p-8">
            <img src={pfp} className="rounded-full w-45 h-45 duration-250 hover:scale-105" />
            <div className="md:pl-9">
              <div className="text-5xl font-bold mt-4 text-center md:text-left text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-indigo-300 to-pink-500">Ilen Vin</div>
              <div className="text-base md:text-lg text-center md:text-left md:pl-1">frontend developer</div>
            </div>
          </div>
          <hr className="h-px bg-gray-50 dark:opacity-20 mt-4 md:mt-2 border-0 w-full"></hr>

          <div className="pt-5 pb-10 md:pb-20 px-5 md:px-12 w-full h-full overflow-y-auto text-base md:text-lg/9">
            <div className="pb-3">hi! i'm ilen, a web developer. i...</div>
            <ul className="mt-2 pl-6 list-disc">
              <li>do frontend web development,</li>
              <li>develop scalable system,</li>
              <li>like interactive website.</li>
            </ul>

            <div className="py-5">interested in collabolation? send me an email at <a href="mailto:ilen8vin@gmail.com" rel="noopener noreferrer">ilen8vin@gmail.com</a>! :)</div>
            
            <span className="font-semibold text-xl md:text-2xl">EDUCATION</span>
            <div className="my-2 border-l-4 pl-3 border-secondary">
              <p className="md:pt-3 text-base md:text-lg/4">Bachelor of Science in Computer Science</p>
              <span className="text-sm/6 text-gray-400">(GRADUATED 2022)</span>
            </div>
            <br/>

            <span className="font-semibold text-xl md:text-2xl">OTHER INTERESTS</span>
            <ul className="mt-2 pl-6 list-disc">
              <li>watching donghua, series</li>
              <li>reading danmei, manhua...</li>
              <li>roleplay and cozy games heheh</li>
              <li>discover new recipes, collecting things</li>
              <li>chiikawa :)</li>
            </ul>
            <br/>

            <span className="font-semibold text-xl md:text-2xl">LANGUAGE PROFICIENCY</span>
            <div className="my-2 border-l-4 pl-3 border-secondary">
              <p>i have native fluency in <span className="font-bold text-primary">Khmer</span>, and can communicate in good <span className="font-bold text-primary">English</span>.</p>
            </div>
          </div>
        </div>
    </>
  )
}

const AboutWindow = WindowWrapper(About, "about")

export default AboutWindow