import './App.css'
import Home from './components/Home'
import Nav from './components/Nav'
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import About from './windows/About'
import Contact from './windows/Contact'
gsap.registerPlugin(Draggable)

function App() {

  return (
    <>
      <Nav />
      <Home />

      <About />
      <Contact />
    </>
  )
}

export default App
