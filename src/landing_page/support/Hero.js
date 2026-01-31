import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid text-white p-5"
      id="supportHero"
      style={{ minHeight: "75vh" }}
    >
      {/* Top bar – SAME position */}
      <div className="container d-flex justify-content-between align-items-center py-5">
        <h4 className="mb-0">Support Portal</h4>

        {/* thoda beech lane ke liye */}
        <a
          href="#"
          className="text-white text-decoration-none me-5"
        >
          Track Tickets
        </a>
      </div>

      {/* Content – SAME line ke niche */}
      <div className="container">
        <div className="row gx-5 align-items-start">

          {/* Left content */}
          <div className="col-md-6">
            <h1 className="fs-3 mb-4 lh-base">
              Search for an answer or browse help topics to create a ticket
            </h1>

            {/* input SAME */}
            <input
              className="form-control form-control-lg mb-4"
              placeholder="Eg. how do I activate F&O"
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="#" className="text-white text-decoration-none">
                Track account opening
              </a>
              <a href="#" className="text-white text-decoration-none">
                Track segment activation
              </a>
              <a href="#" className="text-white text-decoration-none">
                Intraday margins
              </a>
              <a href="#" className="text-white text-decoration-none">
                Kite user manual
              </a>
            </div>
          </div>

          {/* Right content */}
          <div className="col-md-6 ps-md-5">
            <h1 className="fs-3 mb-4">Featured</h1>
            <ol className="ps-3">
              <li className="mb-3">
                <a href="#" className="text-white text-decoration-none">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
