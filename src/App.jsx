import About from "./sections/About.jsx"
import Experiences from "./sections/Experiences.jsx"
import Hero from "./sections/Hero.jsx"
import Navbar from "./sections/navbar.jsx"

const App = () => {
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <Hero/>
      <About/>
     
      <Experiences/>
      

    
    </div>
  )
}

export default App