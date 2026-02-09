import airport from "./assets/images/airport.jpg";
import industry from "./assets/images/industry.jpg";
import traffic from "./assets/images/traffic.jpg";
import aeroplane from "./assets/images/aeroplane1.jpg";

function Monopoly() {
  return (
    <section className="monopoly-section">
      <div className="container text-center">
        <h2 className="section-title">
          A Monopoly in the Making <br />
          <span>Closest Premium Hotel to Tirupati International Airport</span>
        </h2>

        <div className="row g-4 mt-5">
          <div className="col-md-3">
            <div className="image-info-card">
              <img src={airport} alt="Airport" />
              <div className="image-overlay-text">
                3 km from <br />
                the airport <br />
                first stop for <br />
                millions
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="image-info-card">
              <img src={industry} alt="Industry" />
              <div className="image-overlay-text">
                Nearby <br />
                industrial hubs <br />
                Dixon, Celkon, <br />
                SriCity
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="image-info-card">
              <img src={traffic} alt="Traffic" />
              <div className="image-overlay-text">
                Year <br />
                round pilgrimage <br />
                traffic to <br />
                Tirumala
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="image-info-card">
              <img src={aeroplane} alt="Flights" />
              <div className="image-overlay-text">
                21+ daily flights <br />
                guaranteed <br />
                demand
              </div>
            </div>
          </div>
        </div>

        <div className="hotel-confirmation mt-5">
          <h4>A Premium, Professionally Managed Hotel</h4>
          <p>A 3-Star Plus / 4-Rated Business Hotel</p>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-md-3">
            <p className="simple-feature">
              50 Premium <br />
              Rooms
            </p>
          </div>

          <div className="col-md-3">
            <p className="simple-feature">
              Full-service dining <br />
              & conference facilities
            </p>
          </div>

          <div className="col-md-3">
            <p className="simple-feature">
              Designed for <br />
              corporate travelers, <br />
              pilgrims, and transit <br />
              guests
            </p>
          </div>

          <div className="col-md-3">
            <p className="simple-feature">
              Brand-managed <br />
              operations. <br />
              You relax, <br />
              we run.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Monopoly;
