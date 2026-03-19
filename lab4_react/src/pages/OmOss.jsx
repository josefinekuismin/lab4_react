import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

class OmOssPage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />
        
        <main className="about">
          <section className="about-hero">
            <h1>Om oss</h1>
          </section>

          <div className="about-intro">
            <p>
              Recepten.se är en webbplats för dig som vill hitta enkla och tydliga
              recept för vardag och fest. Här samlas recept med
              steg-för-steg-beskrivningar som gör matlagning och bakning lättare
              och mer inspirerande.
            </p>
          </div>

          <section className="about-grid">
            <div className="about-item">
              <h2>Vilka är vi?</h2>
              <div className="about-card">
                <p>Text...</p>
              </div>
            </div>

            <div className="about-item">
              <h2>Vad har vi för mål?</h2>
              <div className="about-card">
                <p>Text...</p>
              </div>
            </div>

            <div className="about-item">
              <h2>För vem?</h2>
              <div className="about-card">
                <p>Text...</p>
              </div>
            </div>

            <div className="about-item">
              <h2>Vad erbjuder vi?</h2>
              <div className="about-card">
                <p>Text...</p>
              </div>
            </div>
          </section>

          <section className="contact">
            <h2>Kontakta oss</h2>
            <p>
              Fyll i formuläret så öppnas ditt e-postprogram med ett färdigt mejl
              till oss.
            </p>

            <form
              className="contact-form"
              action="mailto:josefine4597@gmail.com"
              method="post"
              encType="text/plain"
            >
              <div className="form-row">
                <label htmlFor="name">Namn</label>
                <input id="name" name="Namn" type="text" required />
              </div>

              <div className="form-row">
                <label htmlFor="email">E-post</label>
                <input id="email" name="E-post" type="email" required />
              </div>

              <div className="form-row">
                <label htmlFor="subject">Ämne</label>
                <input id="subject" name="Ämne" type="text" required />
              </div>

              <div className="form-row">
                <label htmlFor="message">Meddelande</label>
                <textarea
                  id="message"
                  name="Meddelande"
                  rows="6"
                  required
                ></textarea>
              </div>

              <button className="btn" type="submit">
                Skicka
              </button>
            </form>
          </section>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default OmOssPage;