import React, { Component } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ScrollTopButton from "../components/ScrollTopButton";

class MatOchBakTipsPage extends Component {
  render() {
    return (
      <>
      <Header />
      <Nav />
        
        <main className="advise">
          <section className="advise-hero">
            <h1>Mat- och Baktips</h1>
          </section>

          <div className="advise-intro">
            <p>
              Denna sida är under produktion, men du kan se en tabell för
              måttomvandlingar samt svar på vanliga frågor nedan.
            </p>
          </div>

          <section className="conversion-table-section">
            <h2 className="table-title">Måttomvandling</h2>

            <table className="conversion-table">
              <thead>
                <tr>
                  <th>Mått</th>
                  <th>Motsvarar</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1 dl</td>
                  <td>100 ml</td>
                </tr>
                <tr>
                  <td>1 msk</td>
                  <td>15 ml</td>
                </tr>
                <tr>
                  <td>1 tsk</td>
                  <td>5 ml</td>
                </tr>
                <tr>
                  <td>1 cup</td>
                  <td>2,4 dl</td>
                </tr>
                <tr>
                  <td>1 oz</td>
                  <td>28 g</td>
                </tr>
                <tr>
                  <td>1 lb</td>
                  <td>454 g</td>
                </tr>
              </tbody>
            </table>
          </section>
        </main>

        <ScrollTopButton />
        <Footer />
      </>
    );
  }
}

export default MatOchBakTipsPage;