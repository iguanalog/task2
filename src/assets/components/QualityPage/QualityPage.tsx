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

        <footer className="qp-footer">
          <div>Copyright © 1998-2025 Centrul de Comunicații — ULBS</div>
          <div className="qp-small-links">
            <a href="/ro/disclaimer/">Termeni de utilizare</a>
            <a href="/ro/sitemap/">Sitemap</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
