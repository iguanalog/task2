import './QualityPage.css'
import logo from '../../../../original/task2/task2/images/LOGO-ULBS_orizontal_negativ.png'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Content } from './Content'
// right-side contact card removed; contact info moved to sidebar

export default function QualityPage() {
  return (
    <div className="qp-wrap">
      <div className="qp-container">
        <Header logoSrc={logo} />

        <div className={`qp-grid`}>
          <Sidebar />

          <main className="qp-main">
            <Content />
          </main>
        </div>

        <footer className="qp-footer" aria-label="Footer">
          <div className="qp-footer-top">
            <nav className="qp-footer-nav" aria-label="Footer links">
              <a href="/ro/contact/">Informatii Contact ULBS</a>
              <span className="qp-footer-sep">|</span>
              <a href="/ro/sitemap/">Sitemap ULBS</a>
              <span className="qp-footer-sep">|</span>
              <a href="/ro/browser-requirements/">Cerinţe Browser</a>
              <span className="qp-footer-sep">|</span>
              <a href="mailto:webmaster@ulbs.ro">Pentru sugestii</a>
            </nav>
          </div>

          <div className="qp-footer-bottom">
            <div>
              <a href="/ro/centrul-de-comunicatii/">Centrul de Comunicații</a>
              <span className="qp-footer-sep">|</span>
              <a href="/ro/termeni-de-utilizare/">Termeni de utilizare</a>
              <span className="qp-footer-copyright">&nbsp;© 1998-2025</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
