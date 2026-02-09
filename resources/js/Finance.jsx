function Finance() {
  return (
    <section className="Finance-section">
      <div className="container text-center">
        <h3 className="financial-title">
          <span className="black-text">Financial Snapshot:</span>{" "}
          <span className="brown-text">Conservative &amp; Transparent</span>
        </h3>
      </div>

      <div className="auto-scroll-wrapper">
        <div className="auto-scroll-track">
          <button className="scroll-card">
            <p className="card-title">Appriciation (Annual)</p>
            <p className="card-desc">Airport Zone</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Metric</p>
            <p className="card-desc">Projection</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Stabilized occupancy</p>
            <p className="card-desc">80%+</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Average Daily Rate (ADR)</p>
            <p className="card-desc">₹4,000–₹4,500</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Annual Investor Yield</p>
            <p className="card-desc">12–18%</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">5-Year IRR Potential</p>
            <p className="card-desc">22–30%</p>
          </button>

          {/* Duplicate cards for seamless auto-scroll */}
          <button className="scroll-card">
            <p className="card-title">Appriciation (Annual)</p>
            <p className="card-desc">Airport Zone</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Metric</p>
            <p className="card-desc">Projection</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Stabilized occupancy</p>
            <p className="card-desc">80%+</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Average Daily Rate (ADR)</p>
            <p className="card-desc">₹4,000–₹4,500</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">Annual Investor Yield</p>
            <p className="card-desc">12–18%</p>
          </button>

          <button className="scroll-card">
            <p className="card-title">5-Year IRR Potential</p>
            <p className="card-desc">22–30%</p>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Finance;
