import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import SocialLinks from "./Components/Sociallinks";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Card from "./Components/Card";
import Testimonial from "./Components/Testimonial";
import Experience from "./Components/Experience";
import AcademicPortfolio from "./Components/AcademicPortfolio";
function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <AcademicPortfolio />
      <Experience />
      <Testimonial />
      <Contact />

      <SocialLinks />
    </div>
  );
}

export default App;
