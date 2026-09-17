import Link from 'next/link'

export default function Sidebar({ active = 'home' }) {
  return (
    <aside>
      <div>
        <Link href="#home" className="logo">Carret</Link>
        <div className="logo-sub">laboratori de fotografia</div>
      </div>

      <nav>
        <ul>
          <li><a href="#home" id="nav-home" className={active==='home'? 'active':''} onClick={(e)=>{e.preventDefault(); location.hash='home';}}>Inici</a></li>
          <li><a href="#serveis" id="nav-serveis" className={active==='serveis'? 'active':''} onClick={(e)=>{e.preventDefault(); location.hash='serveis';}}>Serveis</a></li>
          <li><a href="#lab" id="nav-lab" className={active==='lab'? 'active':''} onClick={(e)=>{e.preventDefault(); location.hash='lab';}}>El laboratori</a></li>
          <li><a href="#contacte" id="nav-contacte" className={active==='contacte'? 'active':''} onClick={(e)=>{e.preventDefault(); location.hash='contacte';}}>Contacte</a></li>
        </ul>
      </nav>

      <div className="sidebar-bottom">
        Girona<br/>
        C-41 · B/N · E-6 · ECN-2
      </div>
    </aside>
  )
}
