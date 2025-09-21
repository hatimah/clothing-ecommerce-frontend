// src/components/OurStory.jsx
import "./OurStory.css";
import storyImage from "../assets/our-story.jpg"; // Replace with your actual image

export default function OurStory() {
  return (
    <section className="our-story">
      <div className="story-container">
        <div className="story-image">
          <img src={storyImage} alt="Our Story" />
        </div>
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            At Kalungu Banana Fiber, we are passionate about sustainability
            and empowering local communities in Uganda. Our products are made
            from natural banana fibers, carefully handcrafted to bring you
            eco-friendly, beautiful, and durable items.
          </p>
          <p>
            We work closely with farmers and artisans, supporting fair
            trade practices while promoting environmental responsibility. Every
            product tells a story of tradition, creativity, and care for the
            planet.
          </p>
        </div>
      </div>
    </section>
  );
}
