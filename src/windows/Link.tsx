import WindowHeader from "../components/WindowHeader"
import WindowWrapper from "../hoc/WindowWrapper"

const Link = () => {
  return (
    <>
    <WindowHeader target="link" title="link" />

    <div className="cursor-default flex flex-col items-start bg-white/95 dark:bg-black/85 border-2 border-secondary dark:border-white rounded-b-xl m-0 shadow-flat w-full h-[400]">
      <div className="flex flex-col pt-6 p-4 md:p-0 md:grid md:grid-cols-4 md:grid-rows-2 md:justify-center md:place-items-center">
        <div className="border rounded-lg border-gray-lighter p-2 m-1 md:border-0 md:m-3 md:self-center">
          <button className="bg-transparent duration-250 cursor-pointer hover:scale-105 active:scale-90">
            <div className="flex md:flex-col items-center">
              <img draggable="false" alt="twitter" loading="lazy" width="128" height="128" decoding="async" data-nimg="1" className="hidden dark:block drop-shadow-flat w-(--icon-button-width)" />
              <div className="font-mono font-bold text-lg md:text-(length:--body-size) text-center text-gray ml-6 md:ml-0">twitter</div>
            </div>
          </button>
        </div>
        <p className="md:block flex mt-2 px-12 pt-3 pb-4 rounded-md border border-gray-lighter text-sm text-gray">clicking any of the links will open a new tab!</p>
      </div>
    </div>
    </>
  )
}

const LinkWindow = WindowWrapper(Link, "link")

export default LinkWindow