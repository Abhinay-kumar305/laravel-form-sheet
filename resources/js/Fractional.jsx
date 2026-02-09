import hotel from "./assets/images/hotel.png";
import key from "./assets/images/key.png";
import sharegraph from "./assets/images/sharegraph.png";
import professional from "./assets/images/profesional.png";

function Fractional() {
  return (
    <section className="fractional-entry-section">
      <div className="fractional-entry-container text-center">
        <div className="big-card p-4">
          <h2>Fractional Entry, Full Benefits</h2>

          <p className="subtitle">
            Investment starts from 50 lakhs. Own a Premium Hotel Room & Share in All
            Revenue.
          </p>

          <div className="row g-3 mt-4">
            <div className="col-md-3">
              <div className="feature-card">
                <img src={hotel} alt="Fully furnished room" />
                <p>
                  Fully <br />
                  furnished <br />
                  premium hotel <br />
                  room
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="feature-card">
                <img src={key} alt="Asset ownership" />
                <p>
                  Proportionate <br />
                  land ownership <br />
                  (asset-backed security)
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="feature-card">
                <img src={sharegraph} alt="Share in hotel income" />
                <p>
                  Share in hotel <br />
                  operating income <br />
                  (rooms, F&B, events)
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="feature-card">
                <img src={professional} alt="Managed professionally" />
                <p>
                  Completely passive <br />
                  managed by <br />
                  professionals
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Fractional;
