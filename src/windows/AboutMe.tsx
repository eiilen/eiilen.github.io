import WindowHeader from '../components/WindowHeader'
import WindowWrapper from '../hoc/WindowWrapper'

const AboutMe = () => {
  return (
    <>
      <div id="window-header">
        <WindowHeader target="aboutme" title="about me" />
      </div>

      <div className="justify-center cursor-default items-center flex flex-col bg-white/95 dark:bg-black/65 border-white border-2 rounded-b-xl m-0 shadow-flat w-(--window-width) h-(--window-height)">
          <div className="my-10">
            <p className="text-center font-medium font-body text-6xl">hi! <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-300 via-indigo-300 to-pink-500">i’m ilen</span></p>
            <p className="text-center text-lg">developer | part-time chiikawa</p>      
          </div>
        </div>
    </>
  )
}

const AboutMeWindow = WindowWrapper(AboutMe, "aboutme")

export default AboutMeWindow