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
                    <p className="cell-label">Girona · Film Lab</p>
                    <h1 className="frame-title">Carret<br/><em>Filmlab</em></h1>
                    <p className="hero-description">
                      <em>La fotografia com a art</em>
                      <br/>
                      El Carret vol esdevenir un <strong>espai comunitari</strong>, un punt de trobada 
                      de referència per a la cultura fotogràfica a Girona i un laboratori 
                      de fotografia analògica, defensant el valor de la fotografia 
                      autèntica com a eina per documentar, celebrar i conservar el món real.
                      <br/><br/>
                      El que el fa diferent és el concepte d’espai
                      viu: un lloc on trobar-se i revisar negatius,
                      aprendre amb cursos i tallers de revelat en
                      cambra fosca, i participar en photowalks
                      mensuals i exposicions de fotògrafs
                      emergents. Volem ser el punt de trobada de
                      la nova generació de fotògrafs de les
                      comarques gironines.
                      <br/><br/>
                      Treballem amb una processadora Noritsu V30, un
                      escàner Fuji Frontier sp3000 i impresora Fuji Frontier-S DX100 
                      per oferir la millor qualitat, amb la opció de revelat, escanejat, 
                      impressió i ampliació, gràcies també a la nostra cambra fosca.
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
                    <p>Color (C-41), Blanc i Negre (BN), Diapositives (ECN2) i E6</p>
                    <button className="add-btn" onClick={() => addToCart('Color C-41', 'M', 12)}>Afegir des de 12 €</button>
                  </article>

                  <article className="service-card">
                    <h2>Material fotogràfic</h2>
                    <div className="service-card-image"><img src="botiga.jpeg" alt="Material fotogràfic" /></div>
                    <p>Pel·lícules, càmeres de segona mà, llibres i complements</p>
                    <button className="add-btn" onClick={() => addToCart('Material fotogràfic', 'M', 12)}>Consultar</button>
                  </article>

                  <article className="service-card">
                    <h2>Tallers i cambra fosca</h2>
                    <div className="service-card-image"><img src="cambra-fosca.png" alt="Tallers i cambra fosca" /></div>
                    <p>Tallers de fotografia, lloguer de cambra fosca i lloguer d'estudi de fotografia</p>
                    <button className="add-btn" onClick={() => addToCart('Tallers i cambra fosca', 'Sessió', 18)}>Afegir</button>
                  </article>

                  <article className="service-card">
                    <h2>Exposicions</h2>
                    <div className="service-card-image"><img src="exposicions.png" alt="Exposicions" /></div>
                    <p>Impulsar projectes i exposicions comunitàries</p>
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
                <h1 style={{fontSize:'42px', color:'#000', marginBottom:'32px'}}>Comunitat</h1>

                <div className="community-layout">
                  <article className="community-intro">
                    <p className="community-kicker">PUNT DE TROBADA / GIRONA</p>
                    <p className="community-lead">
                      Un espai viu per crear, aprendre i compartir
                      la cultura fotogràfica analògica.
                    </p>
                    <p className="community-copy">
                      Des del Carret volem fomentar una comunitat de fotògrafs aficionats i professionals.
                      Aquí publicarem workshops, photowalks i exposicions, i també buscarem mantenir viu
                      l’intercanvi d’idees, experiències i projectes.
                    </p>
                  </article>

                  <div className="community-program">
                    <article className="community-item">
                      <span className="community-item-index">01</span>
                      <div>
                        <h2>Workshops</h2>
                        <p>Revelat, impressió i aprenentatge en petit grup.</p>
                      </div>
                      <span className="community-item-arrow" aria-hidden="true">↗</span>
                    </article>

                    <article className="community-item">
                      <span className="community-item-index">02</span>
                      <div>
                        <h2>Photowalks</h2>
                        <p>Sortides mensuals per observar i fotografiar Girona.</p>
                      </div>
                      <span className="community-item-arrow" aria-hidden="true">↗</span>
                    </article>

                    <article className="community-item">
                      <span className="community-item-index">03</span>
                      <div>
                        <h2>Exposicions</h2>
                        <p>Un espai per fer visibles projectes emergents i comunitaris.</p>
                      </div>
                      <span className="community-item-arrow" aria-hidden="true">↗</span>
                    </article>
                  </div>
                </div>

                <a className="community-submit" href="mailto:elcarretfilmlab@gmail.com">
                  <span>
                    <strong>Comparteix el teu projecte</strong>
                    <small>Parla’ns de la teva idea i busquem fórmules per fer-la possible.</small>
                  </span>
                  <span className="community-submit-action">Escriu-nos →</span>
                </a>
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
                <h1 style={{fontSize:'42px', color:'#000', marginBottom:'32px'}}>Contacte</h1>

                <article className="contact-card" aria-label="Informació de contacte">
                  <div className="contact-card-header">
                    <span>CARRET / GIRONA</span>
                    <span>FRAME 04</span>
                  </div>

                  <div className="contact-card-body">
                    <div className="contact-card-copy">
                      <p className="contact-label">PARLEM?</p>
                      <p className="contact-intro">
                        Tens un projecte fotogràfic, vols visitar el laboratori
                        o saber més dels tallers i les exposicions?
                      </p>
                    </div>

                    <div className="contact-details">
                      <a className="contact-row" href="mailto:elcarretfilmlab@gmail.com">
                        <span className="contact-row-label">CORREU</span>
                        <span className="contact-row-value">elcarretfilmlab@gmail.com</span>
                        <span className="contact-row-arrow" aria-hidden="true">→</span>
                      </a>

                      <div className="contact-row">
                        <span className="contact-row-label">UBICACIÓ</span>
                        <span className="contact-row-value">Girona</span>
                      </div>

                      <div className="contact-row">
                        <span className="contact-row-label">SERVEIS</span>
                        <span className="contact-row-value">C-41 · B/N · TALLERS · EXPOSICIONS</span>
                      </div>
                    </div>
                  </div>

                  <div className="contact-card-footer">
                    <span>EL CARRET</span>
                    <span>LABORATORI FOTOGRÀFIC</span>
                  </div>
                </article>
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