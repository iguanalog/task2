import sunburst from '../../../../original/task2/task2/obj/img/Sunburst_2015.jpg'

export function ContactCard() {
  return (
    <aside className="qp-contact">
      <img src={sunburst} alt="Sunburst" className="qp-sunburst" />
      <div>
        <strong>Informații de contact</strong>
        <p>Adresa: Bd-ul Victoriei 10, Sibiu, 550024, Romania</p>
        <p>Tel: +40-269-217.779</p>
        <p>E-mail: <a href="mailto:dep.calitate@ulbsibiu.ro">dep.calitate@ulbsibiu.ro</a></p>
        <p>Web: <a href="http://calitate.ulbsibiu.ro">calitate.ulbsibiu.ro</a></p>
      </div>
    </aside>
  )
}
