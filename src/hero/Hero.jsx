import vedio from '../assets/hero-vedo.mp4';
import './hero.css';

const Hero = () => {
  return (
    <div className='hero' id='home'>
      <video className='video' src={vedio} autoPlay muted loop></video>
      <div className="hero-content">
        <h1>Welcome to Our Special Place</h1>
        <p>Enjoy a wonderful experience and explore our best products and services.</p>
      </div>
    </div>
  );
};

export default Hero;
