import Head from 'next/head'
import { useEffect, useState } from 'react'

export default function Home() {
  const [active, setActive] = useState('home')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    function update() {
      const h = (location.hash || '#home').replace('#', '')
      setActive(h)
    }
    if (!location.hash) history.replaceState(null, '', '#home')
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const PAGES = ['home', 'serveis', 'lab', 'contacte']

  const handleNavClick = (e, page) => {
    e.preventDefault()
    history.pushState(null, '', `#${page}`)
    setActive(page)
  }

  const addToCart = (service, size, price) => {
    setCart([...cart, { id: Date.now(), service, size, price }])
    setIsCartOpen(true)
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const total = cart.reduce((acc, item) => acc + item.price, 0)

  return (
    <>
      <Head>
        <meta name="description" content="Carret — Laboratori de revelat i escanejat de pel·lícula analògica a Girona." />
        <title>Carret — Laboratori de Fotografia</title>
      </Head>

      <div className="site">
        <aside>
          <div>
            <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="logo" aria-label="Carret — inici">
              <img src="logo.png" alt="Carret — Laboratori Fotogràfic" />
            </a>
            <div className="logo-sub">FILMLAB · GIRONA</div>

            <nav>
              <ul>
                <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={active === 'home' ? 'active' : ''}>Inici</a></li>
                <li><a href="#serveis" onClick={(e) => handleNavClick(e, 'serveis')} className={active === 'serveis' ? 'active' : ''}>Serveis</a></li>
                <li><a href="#lab" onClick={(e) => handleNavClick(e, 'lab')} className={active === 'lab' ? 'active' : ''}>Comunitat</a></li>
                <li><a href="#contacte" onClick={(e) => handleNavClick(e, 'contacte')} className={active === 'contacte' ? 'active' : ''}>Contacte</a></li>
              </ul>
            </nav>

            <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
              <span>Carret</span>
              <span>[{cart.length}]</span>
            </button>
          </div>

          <div className="sidebar-bottom">
            Girona 2027<br />
            © {new Date().getFullYear()} CARRET
          </div>
        </aside>

        <div className="film-strip-wrapper">
          <div className="film-strip-track" style={{ transform: `translateX(-${PAGES.indexOf(active) * 100}%)` }}>

            {/* FOTOGRAMA 01: HOME */}
            <div className="strip-frame" id="frame-home">
              <div className="emulsion-top">
                <span>KODAK SAFETY FILM 400</span>
                <span>01 / 1A</span>
              </div>
              
              <div className="inner-content">
                <div className="home-layout">
                  <div className="home-copy">
                    <p className="cell-label">Girona · Laboratori Fotogràfic</p>
                    <h1 className="frame-title">Carret<br/><em>Filmlab</em></h1>

                    <p className="hero-description">
                      El Carret vol esdevenir un espai comunitari, un punt de trobada 
                      de referència per a la cultura fotogràfica a Girona i un laboratori 
                      de fotografia analògica, defensant el valor de la fotografia 
                      autèntica com a eina per documentar, celebrar i conservar el món real.

                      El que ens fa diferents és el concepte d’espai
                      viu: un lloc on trobar-se i revisar negatius,
                      aprendre amb cursos i tallers de revelat en
                      cambra fosca, i participar en photowalks
                      mensuals i exposicions de fotògrafs
                      emergents. Volem ser el punt de trobada de
                      la nova generació de creadors visuals de les
                      comarques gironines.
                    </p>

                    <div className="quick-links">
                      <a href="#serveis" onClick={(e) => handleNavClick(e, 'serveis')} className="quick-link-item">
                        <span className="label">Revelat d'imatges</span>
                        <span className="title">Veure Tarifes →</span>
                      </a>
                      <a href="#lab" onClick={(e) => handleNavClick(e, 'lab')} className="quick-link-item">
                        <span className="label">Comunitat</span>
                        <span className="title">Com treballem →</span>
                      </a>
                    </div>
                  </div>

                  <figure className="home-photo">
                    <img src="girona.jpg" alt="Vista de Girona des d'una terrassa" />
                  </figure>
                </div>
              </div>

              <div className="emulsion-bottom">
                <span>EASTMAN KODAK COMPANY</span>
                <span>FRAME 01</span>
              </div>
            </div>

            {/* FOTOGRAMA 02: SERVEIS */}
            <div className="strip-frame" id="frame-serveis">
              <div className="emulsion-top">
                <span>KODAK SAFETY FILM 400</span>
                <span>02 / 2A</span>
              </div>
              
              <div className="inner-content">
                <h1 style={{fontSize:'42px', color:'#000', marginBottom:'32px'}}>Serveis i Preus</h1>

                <div className="service-grid">
                  <article className="service-card">
                    <h2>Revelat i impressió</h2>
                    <div className="service-card-image"><img src="revelat.png" alt="Revelat i impressió" /></div>
                    <p>Color C-41 i blanc i negre</p>
                    <button className="add-btn" onClick={() => addToCart('Color C-41', 'M', 12)}>Afegir des de 12 €</button>
                  </article>

                  <article className="service-card">
                    <h2>Material fotogràfic</h2>
                    <div className="service-card-image"><img src="botiga.jpeg" alt="Material fotogràfic" /></div>
                    <p>Pel·lícules i formats disponibles</p>
                    <button className="add-btn" onClick={() => addToCart('Material fotogràfic', 'M', 12)}>Consultar</button>
                  </article>

                  <article className="service-card">
                    <h2>Tallers i cambra fosca</h2>
                    <div className="service-card-image"><img src="cambra-fosca.png" alt="Tallers i cambra fosca" /></div>
                    <p>Tallers i sessions guiades</p>
                    <button className="add-btn" onClick={() => addToCart('Tallers i cambra fosca', 'Sessió', 18)}>Afegir</button>
                  </article>

                  <article className="service-card">
                    <h2>Exposicions</h2>
                    <div className="service-card-image"><img src="exposicions.png" alt="Exposicions" /></div>
                    <p>Projectes i exposicions comunitàries</p>
                    <button className="add-btn" onClick={() => addToCart('Exposició', 'Entrada', 0)}>Consultar</button>
                  </article>
                </div>
              </div>

              <div className="emulsion-bottom">
                <span>EASTMAN KODAK COMPANY</span>
                <span>FRAME 02</span>
              </div>
            </div>

            {/* FOTOGRAMA 03: LAB */}
            <div className="strip-frame" id="frame-lab">
              <div className="emulsion-top">
                <span>KODAK SAFETY FILM 400</span>
                <span>03 / 3A</span>
              </div>
              
              <div className="inner-content">
                <h1 style={{fontFamily:'DM Serif Display', fontSize:'42px', color:'var(--dark)'}}>Comunitat</h1>
                <p style={{fontFamily:'var(--mono)', fontSize:'15px', color:'var(--muted)', marginTop:'20px'}}>
                  Des del Carret volem fomentar una comunitat de fotògrafs aficionats i professionals, és per això
                  que en aquest apartat anirem publicant els Workshops, Photowalks i exposicions que organitzem.
                  També volem que sigui un espai de trobada i intercanvi d'idees, així que si tens algun projecte fotogràfic que vulguis compartir amb nosaltres, no dubtis a contactar-nos.
                </p>
              </div>

              <div className="emulsion-bottom">
                <span>EASTMAN KODAK COMPANY</span>
                <span>FRAME 03</span>
              </div>
            </div>

            {/* FOTOGRAMA 04: CONTACTE */}
            <div className="strip-frame" id="frame-contacte">
              <div className="emulsion-top">
                <span>KODAK SAFETY FILM 400</span>
                <span>04 / 4A</span>
              </div>
              
              <div className="inner-content">
                <h1 style={{fontFamily:'DM Serif Display', fontSize:'42px', color:'var(--dark)'}}>Contacte</h1>
                <p style={{fontFamily:'var(--mono)', fontSize:'12px', marginTop:'20px'}}>Girona · elcarretfilmlab@gmail.com</p>
              </div>

              <div className="emulsion-bottom">
                <span>EASTMAN KODAK COMPANY</span>
                <span>FRAME 04</span>
              </div>
            </div>

        </div>
        </div>
      </div>

      {/* DRAWER CARRET */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid var(--terra)', paddingBottom:'16px'}}>
            <span style={{fontFamily:'DM Serif Display', fontSize:'22px', color:'var(--dark)'}}>Comanda</span>
            <button onClick={() => setIsCartOpen(false)} style={{background:'none', border:'none', fontFamily:'var(--mono)', cursor:'pointer'}}>✕ Tancar</button>
          </div>

          <div style={{margin:'20px 0'}}>
            {cart.length === 0 ? (
              <p style={{fontFamily:'var(--mono)', fontSize:'11px', color:'var(--muted)'}}>El carret està buit.</p>
            ) : (
              cart.map(item => (
                <div key={item.id} style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px dotted var(--terra)', fontFamily:'var(--mono)', fontSize:'11px'}}>
                  <div>
                    <div>{item.service}</div>
                    <div style={{color:'var(--gold)', fontSize:'9px'}}>Mida {item.size}</div>
                  </div>
                  <div>
                    <span>{item.price} €</span>
                    <button onClick={() => removeFromCart(item.id)} style={{background:'none', border:'none', marginLeft:'10px', color:'var(--terra)', cursor:'pointer'}}>✕</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <div style={{display:'flex', justifyContent:'space-between', fontFamily:'var(--mono)', fontWeight:'bold', marginBottom:'16px'}}>
            <span>Total</span>
            <span>{total} €</span>
          </div>
          <button className="checkout-btn">Tramitar Comanda</button>
        </div>
      </div>
    </>
  )
}