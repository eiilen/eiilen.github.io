import './App.css'
import Home from './components/Home'
import Nav from './components/Nav'
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import AboutMe from './windows/AboutMe'
gsap.registerPlugin(Draggable)

function App() {

  return (
    <>
      <Nav />
      <Home />

      <AboutMe />
    </>
  )
}

export default App
