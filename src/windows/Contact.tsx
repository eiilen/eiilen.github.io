import WindowHeader from "../components/WindowHeader"
import WindowWrapper from "../hoc/WindowWrapper"
import { xl3 } from "../assets/images"
import { social } from "../constants"

const Contact = () => {

  const copyEmail = (email: string) => {
  navigator.clipboard.writeText(email);

  const toast = document.createElement('div');
  toast.textContent = "email copied to clipboard";

  const isDark = document.documentElement.classList.contains('dark');
  
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: isDark ? '#18181b' : 'var(--color-yellow-50)', 
    color: isDark ? '#f4f4f5' : '#18181b',
    padding: '12px 24px',
    borderRadius: '4px',
    fontSize: '14px',
    zIndex: '9999',
    transition: 'opacity 0.5s'
  });

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 500);
  }, 2000);
  }
  return (
    <>
      <WindowHeader target="contact" title="contact" />

      <div className="justify-center cursor-default items-center flex flex-col bg-yellow-50/55 dark:bg-black/65 border-secondary dark:border-white border-2 rounded-b-xl m-0 shadow-flat w-full h-[580]">
        <div className="flex flex-col items-center p-6 md:p-7 rounded-b-lg">
          <h2 className="font-semibold text-xl md:text-2xl mb-3">let's connect!</h2>
          <p className="text-center text-base">feel free to contact me on any of these platforms</p>
          <img alt="communication array" loading="lazy" className="p-6" width="315" height="315" src={xl3} />
          
          <div className="flex flex-col pt-6 p-4 md:p-0 md:grid md:grid-cols-4 md:grid-rows-1 md:justify-center md:place-items-center">
            {social.map((item: any) => (
              <div key={item.id} className="border rounded-lg p-2 m-1 md:border-0 md:m-3 md:self-center">
                  <button onClick={() => window.open(`${item.link}`, '_blank')} className="bg-transparent duration-250 cursor-pointer hover:scale-105 active:scale-90">
                    <div className="flex md:flex-col items-center">
                      <i className={` ${item.icon} text-4xl`}></i>
                      <div className="text-center ml-6 md:ml-0">{item.name}</div>
                    </div>
                  </button>
              </div>
            ))}     
          </div>

          <p className="text-center text-base py-4">email me at:
          <a className="cursor-pointer" onClick={() => copyEmail('ilen8vin@gmail.com')}>ilen8vin@gmail.com</a>
          <br/>or press the button below to open your mail app.</p>
          <a href="mailto:ilen8vin@gmail.com" target="_blank" rel="noopener noreferrer">
            <button className="cursor-pointer bg-primary text-white font-semibold rounded-md pt-2 pb-3 px-5
                hover:opacity-85 hover:drop-shadow-sm active:brightness-97 text-base">send me an email!
            </button>
          </a>
        </div>
      </div>
    </>  
    )
}

const ContactWindow = WindowWrapper(Contact, "contact")

export default ContactWindow