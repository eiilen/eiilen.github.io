
import WindowHeader from "../components/WindowHeader"
import { links } from "../constants"
import WindowWrapper from "../hoc/WindowWrapper"

const Link = () => {
  return (
    <>
      <WindowHeader target="link" title="links" />

      <div className="cursor-default flex flex-col p-8 bg-white/95 dark:bg-black/85 border-2 border-secondary dark:border-white rounded-b-xl m-0 shadow-flat w-full h-100">

        {/* Social links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center w-full pt-2">

          {links.map((item: any) => (
            <button
              key={item.id}
              onClick={() => window.open(item.link, "_blank")}
              className="appearance-none bg-transparent! border!
                w-28 h-28 rounded-md border-gray-lighter
                text-gray flex flex-col items-center justify-center
                gap-2 cursor-pointer transition duration-250
                hover:scale-105 active:scale-95"
              style={{ backgroundColor: "transparent" }}
            >
              <i className={`${item.icon} text-4xl`} />

              <span className="font-mono font-bold text-lg text-center text-gray">
                {item.name}
              </span>
            </button>
          ))}

        </div>

        {/* Bottom text */}
        <p className="mt-auto mb-0 self-center text-center px-6 py-3
          rounded-md border border-gray-lighter text-sm text-gray">
          clicking any of the links will open a new tab!
        </p>

      </div>
    </>
  )
}

const LinkWindow = WindowWrapper(Link, "link")

export default LinkWindow