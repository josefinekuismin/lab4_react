import React, { Component } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";
import ToggleStepImages from "../components/ToggleStepImages";

class CookiesPage extends Component {
  render() {
    const stepImages = [
      { src: "/images/cookies/step1.jpg", alt: "Steg 1" },
      { src: "/images/cookies/step2.jpg", alt: "Steg 2" },
      { src: "/images/cookies/step3.jpg", alt: "Steg 3" },
      { src: "/images/cookies/step4.jpg", alt: "Steg 4" },
      { src: "/images/cookies/step5.jpg", alt: "Steg 5" },
      { src: "/images/cookies/step6.jpg", alt: "Steg 6" },
      { src: "/images/cookies/step7.jpg", alt: "Steg 7" },
      { src: "/images/cookies/step8.jpg", alt: "Steg 8" },
      { src: "/images/cookies/step9.jpg", alt: "Steg 9" },
    ];

    return (
      <>
        <Header />
        <Nav />

        <main className="site-cookies">
          <div className="cookies-hero">
            <div className="cookies-hero-bar">
              <h1>Chocolate Chip Cookies</h1>
            </div>
          </div>

          <div className="recipe-hero">
            <img
              src="/images/cookies/cookies1.jpg"
              alt="Chocolate Chip Cookies"
            />
          </div>

          <div className="recipe-infobar">
            <div className="info-left">
              <nav className="breadcrumb" aria-label="Brödsmulor">
                <Link to="/">Startsida</Link>
                <span>/</span>
                <span>Chocolate Chip Cookies</span>
              </nav>

              <div className="meta-row">
                <div className="meta-item">
                  <img
                    src="/images/icons/clock.png"
                    alt=""
                    className="meta-icon"
                  />
                  <span>Tid: Cirka xx minuter</span>
                </div>

                <div className="meta-item">
                  <img
                    src="/images/icons/size.jpg"
                    alt=""
                    className="meta-icon"
                  />
                  <span>Mängd: Cirka xx st kakor</span>
                </div>
              </div>
            </div>

            <div className="info-middle">
              <p className="recipe-desc">
                Chocolate Chip Cookies: Mycket goda små kakor med hackad choklad.
              </p>
            </div>

            <div className="info-right">
              <div className="rating">
                <span>Betyg:</span>
                <span className="stars">☆☆☆☆☆</span>
              </div>

              <div className="actions">
                <button className="action-btn" type="button">
                  <img
                    src="/images/icons/download.jpg"
                    alt=""
                    className="action-icon"
                  />
                  <span>Ladda ned</span>
                </button>

                <button
                  className="action-btn"
                  type="button"
                  onClick={() => window.print()}
                >
                  <img
                    src="/images/icons/printer.jpg"
                    alt=""
                    className="action-icon"
                  />
                  <span>Skriv ut</span>
                </button>

                <button className="action-btn" type="button">
                  <img
                    src="/images/icons/link.png"
                    alt=""
                    className="action-icon"
                  />
                  <span>Kopiera länk</span>
                </button>
              </div>
            </div>
          </div>

          <section className="recipe-steps">
            <div className="recipe-col ingredients">
              <h2 className="pill-title">Ingredienser</h2>

              <ul className="ingredient-list">
                <li>
                  <label>
                    <input type="checkbox" /> 125 g smör
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" /> 1 dl farinsocker
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" /> 100 g mörk choklad
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" /> 1 st ägg
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" /> 1 tsk bakpulver
                  </label>
                </li>
                <li>
                  <label>
                    <input type="checkbox" />
                    <span
                      className="ingredient"
                      data-original="1,5 dl vetemjöl"
                      data-glutenfree="2,5 dl glutenfri mjölmix"
                    >
                      1,5 dl vetemjöl
                    </span>
                  </label>
                </li>

                <li>
                  <label>
                    <input type="checkbox" />
                    <span
                      className="ingredient"
                      data-original="0,5 dl havregryn"
                      data-glutenfree="0,5 dl glutenfria havregryn"
                    >
                      0,5 dl havregryn
                    </span>
                  </label>
                </li>
              </ul>

              <p className="foodlink">
                För mer information om specifika livsmedel, besök{" "}
                <a
                  href="https://www.livsmedelsverket.se"
                  target="_blank"
                  rel="noopener"
                >
                  Livsmedelsverket
                </a>
              </p>

              <img
                className="ingredient-image"
                src="/images/cookies/cookies2.png"
                alt="Chocolate chip cookies"
              />
            </div>

            <div className="recipe-col method">
              <h2 className="pill-title">Gör så här</h2>

              <ol className="step-list">
                <li><strong>Steg 1:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 2:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 3:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 4:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 5:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 6:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 7:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 8:</strong> Här finns en beskrivning...</li>
                <li><strong>Steg 9:</strong> Här finns en beskrivning...</li>
              </ol>
            </div>

            <ToggleStepImages
              title="Bilder steg för steg"
              images={stepImages}
            />
          </section>

          <div className="video-section">
            <p>
              Det är väldigt vanligt att kakorna flyter ut i ugnen. Se video på
              det nedan.
            </p>

            <video controls width="600">
              <source src="/video/cookiesinoven.mp4" type="video/mp4" />
              Din webbläsare stödjer inte video.
            </video>
          </div>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default CookiesPage;