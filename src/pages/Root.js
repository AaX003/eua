import "../css/Root.css";
import About from "./About";
import Footer from "./Footer";
import Hero from "./Hero";
import Nav from "./Nav";
import Newsletter from "./Newsletter";
import Subscriptions from "./Subscriptions";
import Testimonials from "./Testimonials";

function Root() {
  return (
    <div className="container">
     <section id="nav">
        <Nav />
     </section>
     <section id="hero">
        <Hero />
     </section>
     <section id="about">
        <About />
     </section>
     <section id="testimonials">
      <Testimonials />
     </section>
     <section id="subscriptions">
      <Subscriptions />
     </section>
     <section id="newsletter">
      <Newsletter />
     </section>
     <section id="footer">
      <Footer />
     </section>
    </div>
  );
}

export default Root;
