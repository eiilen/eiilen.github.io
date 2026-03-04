import { useState } from 'react'
import { useTheme } from '../hooks/useTheme';

const Nav = () => {
    const { theme, toggleTheme } = useTheme();
    const mute = useState(false);
  
  return (
    <nav className="fixed z-30 h-14 p-1 md:p-3 backdrop-blur">
      <i onClick={() => toggleTheme()} className={`fa-regular fa-${theme === 'light' ? "sun" : "moon"} fa-xl hover:cursor-pointer duration-200 hover:scale-110 hover:-rotate-20 rotate-0 active:scale-75`}></i>
      <i className={`fa-solid fa-${mute ? "volume-xmark" : "volume-high"} fa-lg ml-4 hover:cursor-pointer duration-200 hover:scale-110 active:scale-75`}></i>
    </nav>
  )
}

export default Nav