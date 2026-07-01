import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Component/Header";
import Introduction from "./Component/Intoduction";
import AboutMe from "./Component/AboutMe";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";
import Education from "./Component/Education";
import Skills from "./Component/Skills";
import "aos/dist/aos.css";
import Project from "./Component/Project";
// import Sub_Skill from "./Component/Sub_Skill";



function App() {
  return (
    <div id='home'>
        <Header />
        <Introduction />
        <AboutMe />
        <Education />
        <Skills />
        <Project />
        <Contact />
        <Footer />
    </div>
  );
}

export default App;
