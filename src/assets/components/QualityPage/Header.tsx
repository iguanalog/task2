interface HeaderProps {
  logoSrc: string
}

export function Header({ logoSrc }: HeaderProps) {
  return (
    <header className="qp-header">
      <div className="qp-brand">
        <img src={logoSrc} alt="ULBS logo" className="qp-logo" />
        <div className="qp-title">Departamentul pentru Asigurarea Calității</div>
      </div>
      <nav className="qp-nav">
        <a href="https://www.ulbsibiu.ro">ULBS Home</a>
        <a href="mailto:dep.calitate@ulbsibiu.ro">Contact</a>
      </nav>
    </header>
  )
}
