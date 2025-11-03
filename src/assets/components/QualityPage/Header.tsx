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
    </header>
  )
}
