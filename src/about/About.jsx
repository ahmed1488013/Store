import './about.css';
import aboutImage from '../assets/fasshon.jpeg';

const About = () => {
  return (
    <section className="about-section py-5" id='about'>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="about-image position-relative overflow-hidden rounded shadow-sm">
              <img src={aboutImage} alt="About Us" className="img-fluid" />
              <div className="image-overlay"></div>
            </div>
          </div>

          <div className="col-md-6">
            <h2 className="display-4 text-primary mb-4">Discover Our Story</h2>
            <p className="lead text-muted mb-4">
              Our journey began with a simple vision to create meaningful experiences.
              We’re dedicated to excellence, innovation, and integrity in every aspect
              of our work. As a leader in our field, we deliver unparalleled quality,
              ensuring that every experience with us leaves a lasting impact.
            </p>
            <button className="btn btn-primary btn-lg">Explore More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
