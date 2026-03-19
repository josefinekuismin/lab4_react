import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

import { Link } from "react-router-dom";

class HomePage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />

        <div className="hero">
          <button className="hero-arrow left" aria-label="Föregående bild">
            ‹
          </button>
          <img
            src="/images/hero/bild1.jpg"
            alt="Kollage av olika maträtter"
          />
          <button className="hero-arrow right" aria-label="Nästa bild">
            ›
          </button>
        </div>

        <main className="site-main">
          <section className="intro">
            <h2>
              Välkommen till receptsajten för dig som söker enkla och goda
              recept på mat och bakverk med tydliga beskrivningar och bilder
              steg för steg!
            </h2>
            <p>
              Här finns recept på maträtter till vardagens luncher och
              middagar, huvudrätter och efterrätter till fest, samt bakverk
              till fikat och många andra recept till alla tillfällen.
              <br />
              Hoppas du hittar något du tycker om.
            </p>
          </section>

          <section className="home-recipes">
            <h2 className="section-banner">Dagens recepttips</h2>

            <div className="cards-grid">
              <Link to="/cookies" className="recipe-card">
              <img
                  className="recipe-img"
                  src="../images/index-recipes/cookies.jpg"
                  alt="Chocolate Chip Cookies"
              />
              <h3 className="recipe-title">Chocolate Chip Cookies</h3>
              </Link>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/scones.jpg"
                  alt="Scones"
                />
                <h3 className="recipe-title">Scones</h3>
              </article>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/bolognese.jpg"
                  alt="Italiensk köttfärssås"
                />
                <h3 className="recipe-title">Italiensk köttfärssås</h3>
              </article>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/pannacotta.jpg"
                  alt="Pannacotta"
                />
                <h3 className="recipe-title">Pannacotta</h3>
              </article>
            </div>

            <h2 className="section-banner section-banner--space">
              Våra populäraste recept
            </h2>

            <div className="cards-grid">
              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/pancakes.jpg"
                  alt="Pannkakor"
                />
                <h3 className="recipe-title">Pannkakor</h3>
              </article>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/cheesecake.jpg"
                  alt="Cheesecake"
                />
                <h3 className="recipe-title">Cheesecake</h3>
              </article>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/lasagna.jpg"
                  alt="Lasagne"
                />
                <h3 className="recipe-title">Lasagne</h3>
              </article>

              <article className="recipe-card">
                <img
                  className="recipe-img"
                  src="/images/index-recipes/sockerkaka.jpg"
                  alt="Sockerkaka"
                />
                <h3 className="recipe-title">Sockerkaka</h3>
              </article>
            </div>
          </section>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default HomePage;