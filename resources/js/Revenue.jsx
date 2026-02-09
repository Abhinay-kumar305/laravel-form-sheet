import airport from "./assets/images/airport.jpg";
import temple from "./assets/images/temple.jpg";
import industry from "./assets/images/industry.jpg";

function Revenue() {
  return (
    <section className="revenue-section">
      <div className="container text-center">
        <h2 className="revenue-title">
          Three Unshakeable Revenue Streams
        </h2>

        <p
          className="revenue-subtitle text-center"
          style={{ fontSize: "20px", fontWeight: "700" }}
        >
          This hotel is powered by perpetual demand
        </p>

        <div className="revenue-images">
          <div className="revenue-img rotate-left">
            <img src={airport} alt="Airport Traffic" />
          </div>

          <div className="revenue-img rotate-center">
            <img src={temple} alt="Pilgrimage Demand" />
          </div>

          <div className="revenue-img rotate-right">
            <img src={industry} alt="Corporate Travel" />
          </div>
        </div>

        <div className="row g-4 mt-4 revenue-row ms-5">
          <div className="col-md-3 revenue-col">
            <p className="simple-revenue">
              Airport &amp; Transit Traffic <br />
              High turnover, premium <br />
              pricing
            </p>
          </div>

          <div className="col-md-3 revenue-col">
            <p className="simple-revenue">
              Pilgrimage Demand <br />
              365 days a year, recession <br />
              proof
            </p>
          </div>

          <div className="col-md-3">
            <p className="simple-revenue">
              Corporate &amp; Industrial Travel <br />
              Steady weekday <br />
              occupancy
            </p>
          </div>
        </div>

        
      </div>
    </section>
  );
}

export default Revenue;
