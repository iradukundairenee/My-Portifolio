import { useEffect } from 'react';
import Button from './../components/UI/Button';
import { useForm } from '@formspree/react';
import SuccessSubmit from './SuccessSubmit';

const Contact = () => {
  useEffect(() => {
    const coords: [number, number] = [-1.980760, 30.104810];
    const map = L.map('map').setView(coords, 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(
      map
    );
    L.marker(coords).addTo(map).bindPopup('Hi, I am here 👋').openPopup();
  }, []);

  const [state, handleSubmit] = useForm('mlevjavz');
  if (state.succeeded) {
    return <SuccessSubmit />;
  }

  return (
    <section className="contact">
      <div className="contact__info">
        <h2>Contact Me</h2>
        <div className="form-container">
          <form id="my-form" autoComplete="off" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Name" required />
            <label></label>
            <input type="email" name="email" placeholder="Email" required />
            <label></label>
            <textarea
              id="message"
              name="message"
              placeholder="Message"
              required
            ></textarea>
            <label></label>
            <Button text="Send Message" link="submit" state={state} />
          </form>
        </div>
      </div>

      <div id="map"></div>

      <div className="map-info">
        Irenee Iradukunda 
        <br /> <br />
        Rwanda, Kigali, Kicukiro.
        <br /> <br />
        <span>@</span>:iradukundairenee9@gmail.com
      </div>
    </section>
  );
};

export default Contact;
