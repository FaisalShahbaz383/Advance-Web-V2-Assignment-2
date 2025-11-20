import React from "react";

export default function Home() {
  return (
    <div className="home-page">
      <header className="header">
        <div className="header-content">
          <h1 className='lg-heading text-light main-heading'>travel the world</h1>
          <p className='text-light'>
            travel the world, experience the greatness, it's the best gift given by nature
          </p>
          <a href="#" className='btn btn-primary text-red md-heading'>Explore Places</a>
        </div>
      </header>

      {/* SHOWCASE SECTION */}
      <section className='showcase'>
        <div className="container">
          <div className="row row1">
            <div className="img-box">
              <img src="./img/showcase-photo3.jpg" alt="Image Description"/>
            </div>
            <div className="text-box">
              <h2 className='lg-heading text-black'>DEGANVY, U.K</h2>
              <p className='text-gray'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit...
              </p>
              <a href="/about" className='btn btn-secondary'>More</a>
            </div>
          </div>

          <div className="row row2">
            <div className="img-box">
              <img src="./img/showcase-photo1.jpg" alt="Image Description"/>
            </div>
            <div className="text-box">
              <h2 className='lg-heading text-black'>DESERT, EGYPT</h2>
              <p className='text-gray'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit...
              </p>
              <a href="/about" className='btn btn-secondary'>More</a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="container">
          <div className="box-wrapper">
            <div className="box box-1">
              <i className="fas fa-route fa-2x text-red"></i>
              <h2 className="md-heading">Adventure</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
            </div>

            <div className="box box-2">
              <i className="fas fa-strikethrough fa-2x"></i>
              <h2 className="md-heading">Less Price</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
            </div>

            <div className="box box-3">
              <i className="fas fa-user-check fa-2x text-red"></i>
              <h2 className="md-heading">Experience</h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className='footer'>
        <div className="social-media-links">
          <i className="fab fa-facebook fa-4x"></i>
          <i className="fab fa-twitter fa-4x"></i>
          <i className="fab fa-instagram fa-4x"></i>
        </div>
        <p>World Travel © 2020, All Rights Reserved</p>
      </footer>
    </div>
  );
}