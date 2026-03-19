function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <p className="footer-tagline">
            Goda och enkla recept till vardag och fest med bilder och tydliga
            beskrivningar.
          </p>
          <p className="footer-copy">© recepten.se</p>
        </div>

        <div className="footer-center">
          <p className="footer-title">Kontaktinformation</p>
          <p>Kontaktinformation till ägaren</p>
        </div>

        <div className="footer-right">
          <p className="footer-title">Följ oss på sociala medier!</p>
          <ul className="social-list">
            <li>
              <a href="#" aria-label="Facebook">
                <img src="/images/Facebook.png" alt="Facebook" />
              </a>
            </li>
            <li>
              <a href="#" aria-label="Instagram">
                <img src="/images/Instagram.png" alt="Instagram" />
              </a>
            </li>
            <li>
              <a href="#" aria-label="X">
                <img src="/images/X.png" alt="X" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;