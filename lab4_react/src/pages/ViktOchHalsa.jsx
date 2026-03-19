import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

class ViktOchHalsaPage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />

        <main className="production">
          <section className="production-hero">
            <h1>Vikt & Hälsa</h1>
          </section>

          <div className="production-intro">
            <p>Denna sida är under produktion.</p>
          </div>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default ViktOchHalsaPage;