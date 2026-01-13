import { useEffect, useState } from 'react'

const Nav = () => {
    const [theme, setTheme] = useState('light');
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    const toggleTheme = () => {  
    setTimeout(() => setTheme(theme === 'light' ? 'dark' : 'light'), 250);
  }
  return (
    <div>
        <i onClick={() => toggleTheme()} className={`fa-regular fa-${theme === 'dark' ? "sun" : "moon"} fa-xl hover:cursor-pointer duration-200 hover:scale-110 hover:-rotate-20 rotate-0 active:scale-75`}></i>
    </div>
  )
}

export default Nav