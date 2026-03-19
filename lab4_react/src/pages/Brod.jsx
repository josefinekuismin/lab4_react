import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

class BrodPage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />

        <main className="bread-page">
          <section className="page-hero">
            <h1>Bröd</h1>
          </section>

          <p className="page-subtitle">Här hittar du recept på bröd.</p>

          <input
            type="checkbox"
            id="filter-toggle"
            className="filter-toggle"
            hidden
          />

          <div className="bread-toprow">
            <p className="result-count">4 recept</p>

            <label htmlFor="filter-toggle" className="filter-open">
              Filtrera{" "}
              <img
                src="/images/icons/filter.png"
                alt=""
                className="filter-icon"
              />
            </label>
          </div>

          <label htmlFor="filter-toggle" className="filter-backdrop"></label>

          <div className="bread-layout">
            <div className="bread-list">
              <article className="recipe-row">
                <div className="recipe-info">
                  <h2 className="recipe-title">Titel</h2>
                  <p className="recipe-meta">
                    <img
                      src="/images/icons/clock.png"
                      alt=""
                      className="meta-icon"
                    />
                    Tid: Cirka xx minuter
                  </p>

                  <p className="recipe-meta">
                    <img
                      src="/images/icons/allergy.png"
                      alt=""
                      className="meta-icon"
                    />
                    Allergier: <span className="allergy">Allergen &amp; Allergen</span>
                  </p>
                </div>
                <div className="recipe-thumb" aria-hidden="true"></div>
              </article>

              <article className="recipe-row">
                <div className="recipe-info">
                  <h2 className="recipe-title">Titel</h2>
                  <p className="recipe-meta">
                    <img
                      src="/images/icons/clock.png"
                      alt=""
                      className="meta-icon"
                    />
                    Tid: Cirka xx minuter
                  </p>

                  <p className="recipe-meta">
                    <img
                      src="/images/icons/allergy.png"
                      alt=""
                      className="meta-icon"
                    />
                    Allergier: <span className="allergy">Allergen &amp; Allergen</span>
                  </p>
                </div>
                <div className="recipe-thumb" aria-hidden="true"></div>
              </article>

              <article className="recipe-row">
                <div className="recipe-info">
                  <h2 className="recipe-title">Titel</h2>
                  <p className="recipe-meta">
                    <img
                      src="/images/icons/clock.png"
                      alt=""
                      className="meta-icon"
                    />
                    Tid: Cirka xx minuter
                  </p>

                  <p className="recipe-meta">
                    <img
                      src="/images/icons/allergy.png"
                      alt=""
                      className="meta-icon"
                    />
                    Allergier: <span className="allergy">Allergen &amp; Allergen</span>
                  </p>
                </div>
                <div className="recipe-thumb" aria-hidden="true"></div>
              </article>

              <article className="recipe-row">
                <div className="recipe-info">
                  <h2 className="recipe-title">Titel</h2>
                  <p className="recipe-meta">
                    <img
                      src="/images/icons/clock.png"
                      alt=""
                      className="meta-icon"
                    />
                    Tid: Cirka xx minuter
                  </p>

                  <p className="recipe-meta">
                    <img
                      src="/images/icons/allergy.png"
                      alt=""
                      className="meta-icon"
                    />
                    Allergier: <span className="allergy">Allergen &amp; Allergen</span>
                  </p>
                </div>
                <div className="recipe-thumb" aria-hidden="true"></div>
              </article>
            </div>

            <aside className="filter-panel" aria-label="Filter">
              <h2 className="filter-title">Filter</h2>

              <div className="filter-block">
                <button className="filter-section" type="button">
                  Tid <span aria-hidden="true">^</span>
                </button>

                <label className="filter-item">
                  <input type="checkbox" /> 10-15 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 15-20 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 20-25 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 25-30 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 30-45 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 45-50 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 50-55 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> 55-60 minuter
                </label>
                <label className="filter-item">
                  <input type="checkbox" /> &gt; 60 minuter
                </label>
              </div>

              <button className="filter-section collapsed" type="button">
                Allergier <span aria-hidden="true">˅</span>
              </button>
              <button className="filter-section collapsed" type="button">
                Recensioner <span aria-hidden="true">˅</span>
              </button>
              <button className="filter-section collapsed" type="button">
                Vegetariskt <span aria-hidden="true">˅</span>
              </button>
            </aside>
          </div>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default BrodPage;