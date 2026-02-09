import market from "./assets/images/market.jpg";
import hotel from "./assets/images/hotel.jpg";
import arrow from "./assets/images/arrow.png";

function Investment() {
  return (
    <>
      {/* Investment Opportunity Section */}
      <section className="investment-opportunity">
        <div className="safety-section">
          <div className="safety-image">
            <img src={market} alt="Built for Safety" />
          </div>

          <div className="safety-text">
            <h2>
              <strong>Built for Safety</strong>
            </h2>
            <p>Your investment is protected by:</p>

            <ul>
              <li>Operator-backed minimum revenue assurance</li>
              <li>Escrow-controlled construction funding</li>
              <li>Third-party market validation (Knight Frank/JLL)</li>
              <li>Buy-back option from Year 3</li>
              <li>Full property &amp; business interruption insurance</li>
            </ul>
          </div>
        </div>

        <div className="window-closing">
          <h3>Why Now? The Window is Closing</h3>

          <div className="window-grid">
            <div className="window-item">
              First-mover advantage no competing premium hotel this close to the airport
            </div>
            <div className="window-item">
              Airport expansion already pushing room rates higher
            </div>
            <div className="window-item">
              Only 50 rooms allocation closes permanently once filled
            </div>
            <div className="window-item">
              Industrial boom in SriCity Phase 3 accelerating corporate demand
            </div>
          </div>
        </div>

        <p className="window-note">
          This isn&apos;t just an investment - it&apos;s a legacy asset in the world&apos;s divine capital.
        </p>

        <div className="designed-for">
          <h3>This opportunity is designed for</h3>
          <ul className="designed-list">
            <li>HNIs &amp; NRIs seeking stable passive income</li>
            <li>Doctors, CAs, Lawyers diversifying beyond traditional assets</li>
            <li>Family offices focused on wealth preservation</li>
            <li>Professionals who want ownership without operational headaches</li>
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      
    </>
  );
}

export default Investment;
