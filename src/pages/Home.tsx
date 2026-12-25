import { useRef } from 'react';
import useMouseHoverAnimation from '../utils/mouse-hover-animation';
import Heading from '../utils/heading';
import Button from '../components/UI/Button';

const Home = () => {
  const cRef = useRef<HTMLCanvasElement>(null);

  useMouseHoverAnimation(cRef);

  return (
    <section className="home">
      <h1 className="heading"><Heading /></h1>

      <div className="buttons">
        <Button text="contact me" link="/contact" />
        <Button
          text="my resume"
          link="#"
        />
      </div>

      <canvas id="c" ref={cRef}></canvas>
    </section>
  );
};

export default Home;
