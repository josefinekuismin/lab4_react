import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";
import { Link } from "react-router-dom";

class BakverkPage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />

        <main className="site-bakverk">
          <div className="category-hero">
            <div className="category-hero-bar">
              <h1>Bakverk</h1>
            </div>

            <p className="category-hero-text">
              Här hittar du recept på bullar, kakor, tårtor, muffins, m.m. att baka.
            </p>
          </div>

          <div className="category-grid">
            <Link to="/brod" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/bread.jpg"
                alt="Bröd"
              />
              <p>Bröd</p>
            </Link>

            <a href="bullar.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/buns.jpg"
                alt="Bullar & vetebröd"
              />
              <p>Bullar & vetebröd</p>
            </a>

            <a href="tartor.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/cake.jpg"
                alt="Tårtor"
              />
              <p>Tårtor</p>
            </a>

            <a href="glass.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/icecream.jpg"
                alt="Glass"
              />
              <p>Glass</p>
            </a>

            <a href="efterratter.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/desserts.jpg"
                alt="Efterrätter"
              />
              <p>Efterrätter</p>
            </a>

            <a href="kladdkakor.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/kladdkaka.jpg"
                alt="Kladdkakor"
              />
              <p>Kladdkakor</p>
            </a>

            <a href="smakakor.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/smallcookies.jpg"
                alt="Småkakor"
              />
              <p>Småkakor</p>
            </a>

            <a href="muffins.html" className="category-card">
              <img
                className="card-image"
                src="/images/bakverk/muffin.jpg"
                alt="Muffins & Mjuka kakor"
              />
              <p>Muffins & Mjuka kakor</p>
            </a>
          </div>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default BakverkPage;