import WindowHeader from "../components/WindowHeader"
import WindowWrapper from "../hoc/WindowWrapper"

const Contact = () => {
  return (
    <>
      <div id="window-header">
        <WindowHeader target="contact" title="contact" />
      </div>

      <div className="justify-center cursor-default items-center flex flex-col bg-yellow-50/35 dark:bg-black/65 border-white border-2 rounded-b-xl m-0 shadow-flat w-full h-(--window-height)">
        </div>
    </>  
    )
}

const ContactWindow = WindowWrapper(Contact, "contact")

export default ContactWindow