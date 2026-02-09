import aeroplane from "./assets/images/aeroplane.png";
import hotel from "./assets/images/hotel.png";
import growth from "./assets/images/growth.png";

function ContentCard() {
  return (
    <section className="content-card">
      <div className="container text-center">
        <h2>
          The Future of <br />
          <span>Hospitality Investing</span>
        </h2>

        <p className="subtitle">
          Introducing The Garuda Gateway – a premium 50-key business hotel
          strategically positioned just 3 km from Tirupati International Airport.
          Designed to generate stable passive income from day one.
        </p>

        <div className="row g-2 mt-2">
          <div className="col-md-3">
            <div className="info-box">
              <img
                src={aeroplane}
                alt="Airport Proximity"
                className="info-icon"
              />
              <p>
                Only premium hotel <br />
                within 3 km of the airport
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="info-box">
              <img src={hotel} alt="Hotel Brand" className="info-icon" />
              <p>
                Operated by a <br />
                national hotel brand
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="info-box">
              <img src={growth} alt="Investors" className="info-icon" />
              <p>
                Limited <br />
                investors
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="info-box">
              <img src={growth} alt="Investment" className="info-icon" />
              <p>
                Investment starts from <br />
                50 lakhs fully asset-backed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentCard;
