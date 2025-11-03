import SideButton from '../SideButton/SideButton'
import sunburst from '../../../../original/task2/task2/obj/img/Sunburst_2015.jpg'

interface SidebarProps {
  // placeholder for future props
}

export function Sidebar(_: SidebarProps) {
  return (
    <aside className="qp-sidebar">
      <nav className="qp-sidebar-list">
        <SideButton label="Asigurarea calității" href="#asigurare" extra={
          <div>
            <strong>Asigurarea calității</strong>
            <p style={{marginTop:6,marginBottom:0}}>Organizarea sistemului de management al calităţii la ULBS.</p>
          </div>
        } />

        <SideButton label="Documente directoare asigurarea calității" href="#documents-asigurare" extra={
          <div>
            <strong>Documente directoare asigurarea calității</strong>
            <p style={{marginTop:6,marginBottom:0}}>Documentația suport a sistemului de management al calităţii la ULBS</p>
          </div>
        } />

        <SideButton label="Documente directoare control intern managerial" href="#documents-control" extra={
          <div>
            <strong>Documente directoare control intern managerial</strong>
            <p style={{marginTop:6,marginBottom:0}}>Documentația suport a sistemului de control managerial la ULBS</p>
          </div>
        } />

        <SideButton label="Proceduri PCUe" href="#proc" extra={
          <div>
            <strong>Proceduri PCUe</strong>
            <p style={{marginTop:6,marginBottom:0}}>Proceduri publice specifice.</p>
          </div>
        } />

        <SideButton label="Documente S.M." href="#smi" extra={
          <div>
            <strong>Documente S.M.</strong>
            <p style={{marginTop:6,marginBottom:0}}>Ghiduri, Regulamente, Proceduri operaționale, Instrucțiuni de lucru.</p>
          </div>
        } />

        <SideButton label="Ranking ULBS" href="#ranking" extra={
          <div>
            <strong>Ranking ULBS</strong>
            <p style={{marginTop:6,marginBottom:0}}>U-Multirank</p>
          </div>
        } />

        <SideButton label="Evaluare CD" href="#evaluare-cd" extra={
          <div>
            <strong>Evaluare CD</strong>
            <p style={{marginTop:6,marginBottom:0}}>2020-2021</p>
          </div>
        } />
      </nav>

      <div className="qp-sidebar-bottom" aria-hidden={false}>
        <img src={sunburst} alt="Sunburst" className="qp-sunburst" />
        <div className="qp-contact-meta">
          <strong>Informații de contact</strong>
          <p>Adresa: Bd-ul Victoriei 10, Sibiu, 550024, Romania</p>
          <p>Tel: +40-269-217.779</p>
          <p>E-mail: <a href="mailto:dep.calitate@ulbsibiu.ro">dep.calitate@ulbsibiu.ro</a></p>
          <p>Web: <a href="http://calitate.ulbsibiu.ro" target="_blank" rel="noreferrer">calitate.ulbsibiu.ro</a></p>
        </div>
      </div>
    </aside>
  )
}
