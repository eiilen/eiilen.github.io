import './App.css'
import Home from './components/Home'
import Nav from './components/Nav'
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import About from './windows/About'
import Contact from './windows/Contact'
import Footer from './components/Footer'
import Work from './windows/Work'
import Link from './windows/Link'
gsap.registerPlugin(Draggable)

function App() {

  return (
    <>
      <Nav />
      <Home />

      <About />
      <Link />
      <Work />
      <Contact />
      <Footer />
    </>
  )
}

export default App
