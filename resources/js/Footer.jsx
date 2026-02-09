import footerImg from "./assets/images/footerimg.jpg";

function Footer() {
  return (
    <div className="footer">
      <p>Copyright @2025 thegarudagateway.com</p>
      <p>All Rights Reserved | Privacy Policy | Terms and Conditions Apply</p>

      <img
        src={footerImg}
        alt="Footer Logo"
        className="footer-img"
      />
    </div>
  );
}

export default Footer;
