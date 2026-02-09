import facebook from "./assets/images/facebook.png";
import instagram from "./assets/images/instagram.png";
import youtube from "./assets/images/youtube.png";

function TopHeader() {
  return (
    <div className="top-header">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="social-icons">
          <img src={facebook} alt="Facebook" />
          <img src={instagram} alt="Instagram" />
          <img src={youtube} alt="YouTube" />
        </div>

        <div className="contact">
          <i className="fa fa-phone"></i> +91&nbsp;91234&nbsp;56789
        </div>
      </div>
    </div>
  );
}

export default TopHeader;
