import './App.css'
import './components/Hero.css'
import Navbar from './components/Navbar.jsx'
import Skills from './components/Skills.jsx'
import Hero from './components/Hero.jsx'

function App() {
  return (
    <>
       <Navbar name='Glory' />
        <Hero
         name="Glory Adeniran"
            title="Product Designer/Mobile Developer"
            bio="I'm an aspiring Mobile Developer that designs products and applications to solve real problems for users. I'm currently on a learning journey — developing my skills in user research, product design, and mobile development. I'm eager to build beautiful, responsive web experiences that is user friendly and develop a problem-solving mindset to solving problems."
        />
          <Skills />

    </>
  )
}

export default App
