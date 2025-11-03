import './Modernized.css'

export default function Modernized() {
  return (
    <div className="modern-wrap">
      <header className="modern-header">
        <div className="brand">ULBS — Departamentul pentru Asigurarea Calității</div>
        <nav className="top-links">
          <a href="https://www.ulbsibiu.ro">ULBS Home</a>
          <a href="mailto:dep.calitate@ulbsibiu.ro">Contact</a>
        </nav>
      </header>

      <div className="modern-grid">
        <aside className="modern-sidebar">
          <img className="logo" src="/vite.svg" alt="logo" />
          <h4>Asigurarea calității</h4>
          <p className="muted">Organizarea sistemului de management al calității la ULBS.</p>
          <ul className="sidebar-list">
            <li><a href="#documents">Documente directoare</a></li>
            <li><a href="#proc">Proceduri PCUe</a></li>
            <li><a href="#smi">Documente S.M.</a></li>
            <li><a href="#ranking">Ranking ULBS</a></li>
          </ul>
        </aside>

        <main className="modern-main">
          <article className="card">
            <h1>Serviciul „Asigurarea Calității” (S.A.C.)</h1>
            <p>
              Misiunea SAC este de a dezvolta la nivelul ULBS un Sistem de Management
              bazat pe politici coerente, o structură organizatorică adecvată și proceduri
              care să permită evaluarea, auditarea și îmbunătățirea continuă a calității
              activității universitare.
            </p>

            <section>
              <h3>Rolul Serviciului</h3>
              <ul>
                <li>Sprijină comisia pentru evaluarea și asigurarea calității.</li>
                <li>Planifică acțiuni și organizează echipe pentru documentație.</li>
                <li>Instruiește personalul și gestionează documentele sistemului.</li>
              </ul>
            </section>

            <section>
              <h3>Structura Sistemului de Management</h3>
              <p>Conform organigramei ULBS, structurile organizatorice sunt multiple: servicii, comisii și responsabili pe niveluri.</p>
              <p>Resurse importante și documente pot fi găsite în zona de documente.</p>
            </section>
          </article>

          <aside className="contact-card">
            <div>
              <strong>Informații de contact</strong>
              <p>Adresa: Bd-ul Victoriei 10, Sibiu, 550024, Romania</p>
              <p>Tel: +40-269-217.779</p>
              <p>E-mail: <a href="mailto:dep.calitate@ulbsibiu.ro">dep.calitate@ulbsibiu.ro</a></p>
              <p>Web: <a href="http://calitate.ulbsibiu.ro">calitate.ulbsibiu.ro</a></p>
            </div>
          </aside>
        </main>
      </div>

      <footer className="modern-footer">
        <div>Copyright © 1998-2025 Centrul de Comunicații — ULBS</div>
        <div className="small-links">
          <a href="/ro/disclaimer/">Termeni de utilizare</a>
          <a href="/ro/sitemap/">Sitemap</a>
        </div>
      </footer>
    </div>
  )
}
