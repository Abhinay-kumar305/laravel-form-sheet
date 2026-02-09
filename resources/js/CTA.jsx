import hotel from "./assets/images/hotel.jpg";
import arrow from "./assets/images/arrow.png";

function CTA() {
  return (
    <section className="cta-investor">
      <div className="cta-top">
        <h4>Minimum Requirement</h4>

        <h2>
          ₹1 Crore liquid capital <span>| 3–7 year horizon</span>
        </h2>

        <h3>Secure Your Room Today</h3>

        <div className="cta-steps">
          <span className="download-text">
            Download the Detailed <br />
            Investment Memorandum
          </span>

          <span className="download-text">
            Schedule a <br />
            Private Presentation
          </span>

          <span className="download-text">
            Reserve Your Room
            <br /> Before Allocation Closes
          </span>
        </div>

        <button className="cta-btn-conn">
          <span>Connect with us </span>to Access the Investor Brief
        </button>
      </div>

      <div className="cta-bottom">
        <div className="cta-image">
          <img src={hotel} alt="Garuda Gateway Hotel" />
        </div>

        <div className="cta-form">
          <h3>Let&apos;s get Started</h3>
          <p>
            The point of using Lorem Ipsum is that it
            <br /> has a more-or-less normal
          </p>

          <form>
            <div className="form-row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <div className="form-row">
              <input type="email" placeholder="Email" />
              <input type="tel" placeholder="Phone" />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Investment Capacity" />
              <input type="text" placeholder="Planning to Start Soon" />
            </div>

            <button type="submit" className="submit-btn">
  <img src={arrow} alt="arrow" className="btn-arrow" />
  <span className="submit-text">Submit Now</span>
</button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default CTA;
