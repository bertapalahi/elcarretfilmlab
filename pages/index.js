import Head from 'next/head'
import { useEffect, useState } from 'react'
import Layout from '../components/Layout'

export default function Home() {
  const [active, setActive] = useState('home')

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

  const PAGES = ['home','serveis','lab','contacte']

  return (
    <>
      <Head>
        <meta name="description" content="Carret — Laboratori de revelat i escanejat de pel·lícula analògica a Girona." />
        <title>Carret — Laboratori de Fotografia</title>
      </Head>

      <Layout active={active}>
        <a className="skip-link" href="#home">Salta al contingut</a>

        <div className="film-strip-wrapper">
          <div className="film-strip-track" style={{ transform: `translateX(-${PAGES.indexOf(active) * 100}%)` }}>

            <div className={"strip-frame " + (active==='home' ? 'active' : '')} id="home">
              <div className="emulsion-top">KODAK 400</div>
              <div className="frame-counter">01 / 1A</div>
              <div className="home-grid">
            <div className="home-cell home-cell-hero">
              <p className="home-eyebrow">Girona · Revelat analògic</p>
              <h1 className="home-title">Carret<br/><em>Filmlab</em></h1>
              <p className="home-desc">Revelat i escanejat de pel·lícula analògica. C-41, B/N, E-6 i ECN-2. Dos escàners professionals per a resultats precisos.</p>

              <div className="home-film" aria-hidden="true">
                <div className="home-film-col">
                  <div className="frame"></div>
                  <div className="frame"></div>
                  <div className="frame"></div>
                </div>
                <div className="home-film-col">
                  <div className="frame"></div>
                  <div className="frame"></div>
                  <div className="frame"></div>
                </div>
              </div>
            </div>

            <div className="home-cell home-cell-info">
              <p className="cell-label">serveis</p>
              <h2 className="cell-title">Quatre processos</h2>
              <p className="cell-text">Color C-41, blanc i negre, diapositiva E-6 i negatiu de cine ECN-2. Escaneig en tres mides: M, L i XL.</p>
              <a className="cell-link" href="#serveis">Veure preus</a>
            </div>

            <div className="home-cell">
              <p className="cell-label">el laboratori</p>
              <h2 className="cell-title">Dos escàners</h2>
              <p className="cell-text">Noritsu HS-1800 per a tons càlids i B/N flexible. Fuji Frontier SP-3000 per a color saturat i gra fi.</p>
              <a className="cell-link" href="#lab">Com treballem</a>
            </div>

          </div>
            </div>

            <div className={"strip-frame " + (active==='serveis' ? 'active' : '')} id="serveis">
              <div className="emulsion-top">KODAK 400</div>
              <div className="frame-counter">02 / 2A</div>
              <div className="page-header">
            <h1 className="page-title">Serveis</h1>
            <p className="page-sub">Revelat i escanejat. Preus per carret.</p>
          </div>

          <div className="serveis-seccio">
            <div className="servei-header">
              <span className="servei-nom">Color C-41</span>
              <span className="servei-proces">Negatiu color</span>
            </div>
            <div className="servei-body">
              <div>
                <p className="servei-desc">El procés estàndard per a pel·lícules de color en negatiu. Kodak Gold, Portra, Fuji 200, Colorplus i similars. Temps de revelat ràpid i resultats consistents.</p>
                <p className="servei-maquina">Escàner recomanat: Fuji Frontier SP-3000 o Noritsu HS-1800 segons la pel·lícula.</p>
              </div>
              <table className="preus-taula">
                <tbody>
                  <tr><th>Mida</th><th>Ús</th><th>Preu</th></tr>
                  <tr><td>M</td><td>Xarxes i pantalla</td><td>12 €</td></tr>
                  <tr><td>L</td><td>Impressió fins A4</td><td>14 €</td></tr>
                  <tr><td>XL</td><td>Gran format</td><td>16 €</td></tr>
                </tbody>
              </table>
            </div>

            <div className="servei-header">
              <span className="servei-nom">Blanc i negre</span>
              <span className="servei-proces">Negatiu B/N</span>
            </div>
            <div className="servei-body">
              <div>
                <p className="servei-desc">Revelat de negatiu monocrom. Ilford HP5, Delta, FP4, Kodak Tri-X, T-Max i similars. Escanejat amb calibratge manual per preservar el rang tonal complet.</p>
                <p className="servei-maquina">Escàner: Noritsu HS-1800. Tons neutres, blanc i negre flexible per a l'edició posterior.</p>
              </div>
              <table className="preus-taula">
                <tbody>
                  <tr><th>Mida</th><th>Ús</th><th>Preu</th></tr>
                  <tr><td>M</td><td>Xarxes i pantalla</td><td>14 €</td></tr>
                  <tr><td>L</td><td>Impressió fins A4</td><td>16 €</td></tr>
                  <tr><td>XL</td><td>Gran format</td><td>18 €</td></tr>
                </tbody>
              </table>
            </div>

            <div className="servei-header">
              <span className="servei-nom">Diapositiva E-6</span>
              <span className="servei-proces">Positiu color · 6 banys</span>
            </div>
            <div className="servei-body">
              <div>
                <p className="servei-desc">Procés de 6 banys per a pel·lícules de diapositiva. Kodak Ektachrome E100, Fuji Provia 100F, Fuji Velvia 50 i 100. Colors precisos, latitud estreta, gran saturació.</p>
                <p className="servei-maquina">Procés: 1r Revelador → Inversor → Revelador de color → Pre-blanquejador → Blanquejador → Fixador.</p>
              </div>
              <table className="preus-taula">
                <tbody>
                  <tr><th>Mida</th><th>Ús</th><th>Preu</th></tr>
                  <tr><td>M</td><td>Xarxes i pantalla</td><td>19 €</td></tr>
                  <tr><td>L</td><td>Impressió fins A4</td><td>21 €</td></tr>
                  <tr><td>XL</td><td>Gran format</td><td>23 €</td></tr>
                </tbody>
              </table>
            </div>

            <div className="servei-header">
              <span className="servei-nom">Cinema ECN-2</span>
              <span className="servei-proces">Negatiu cinematogràfic</span>
            </div>
            <div className="servei-body">
              <div>
                <p className="servei-desc">Per a pel·lícules cinematogràfiques perforades per ús fotogràfic. Kodak Vision3 50D, 250D, 500T i CineStill 800T / 50D. Rang dinàmic alt, estètica de cine.</p>
                <p className="servei-maquina">Requereix eliminació del backing remullant. Escàner: Fuji Frontier SP-3000.</p>
              </div>
              <table className="preus-taula">
                <tbody>
                  <tr><th>Mida</th><th>Ús</th><th>Preu</th></tr>
                  <tr><td>M</td><td>Xarxes i pantalla</td><td>16 €</td></tr>
                  <tr><td>L</td><td>Impressió fins A4</td><td>18 €</td></tr>
                  <tr><td>XL</td><td>Gran format</td><td>20 €</td></tr>
                </tbody>
              </table>
            </div>
          </div>
            </div>

            <div className={"strip-frame " + (active==='lab' ? 'active' : '')} id="lab">
              <div className="emulsion-top">KODAK 400</div>
              <div className="frame-counter">03 / 3A</div>
              <div className="page-header">
            <h1 className="page-title">El laboratori</h1>
            <p className="page-sub">Com treballem i amb quines màquines.</p>
          </div>

          <div className="lab-grid">
            <div>
              <p className="lab-body">Carret és un laboratori de revelat analògic a Girona. Treballem amb dos escàners professionals perquè cada tipus de pel·lícula i cada intenció fotogràfica mereix el motor adequat.</p>
              <p className="lab-body">No fem impressió. Ens centrem en el revelat i l'escaneig per entregar fitxers d'alta qualitat, llestos per imprimir o publicar.</p>

              <div className="maquina-bloc">
                <p className="maquina-subtitol">Escàner 01</p>
                <h2 className="maquina-nom">Noritsu HS-1800</h2>
                <p className="maquina-text">Tons càlids i neutres. Excel·lent per a blanc i negre i per a pells en registres rosats i nets. Rang de resolució alt, nitidesa precisa. El blanc i negre escanejat amb el Noritsu dona molt marge per a l'edició posterior.</p>
              </div>

              <div className="maquina-bloc">
                <p className="maquina-subtitol">Escàner 02</p>
                <h2 className="maquina-nom">Fuji Frontier SP-3000</h2>
                <p className="maquina-text">Tons saturats, negres densos i ombres amb lleugera inflexió freda. Gra fi i net. Pells en registres daurats. Ideal per a pel·lícules de color amb caràcter fort com la Portra, la Kodak Gold o les emulsions ECN-2.</p>
              </div>
            </div>

            <div>
              <div className="proces-bloc">
                <p className="proces-titol">Procés C-41 — com funciona</p>
                <div className="proces-passos">
                  <div className="pas"><span className="pas-num">01</span><span className="pas-text">Extreure el cap del carret amb llengua (leader retriever)</span></div>
                  <div className="pas"><span className="pas-num">02</span><span className="pas-text">Leader printer — s'enganxa una guia de càrrega al carret</span></div>
                  <div className="pas"><span className="pas-num">03</span><span className="pas-text">Processadora C-41 — 4 banys a 38°C: Revelador → Blanquejador-fixador → Rentat → Estabilitzador</span></div>
                  <div className="pas"><span className="pas-num">04</span><span className="pas-text">Secat i penjad del negatiu revelat</span></div>
                  <div className="pas"><span className="pas-num">05</span><span className="pas-text">Escaneig: el negatiu passa per l'escàner i es generen els fitxers digitals</span></div>
                  <div className="pas"><span className="pas-num">06</span><span className="pas-text">Entrega dels fitxers per descàrrega digital</span></div>
                </div>
              </div>

              <div className="proces-bloc">
                <p className="proces-titol">Procés E-6 — diapositiva color</p>
                <div className="proces-passos">
                  <div className="pas"><span className="pas-num">01</span><span className="pas-text">1r Revelador</span></div>
                  <div className="pas"><span className="pas-num">02</span><span className="pas-text">Inversor</span></div>
                  <div className="pas"><span className="pas-num">03</span><span className="pas-text">Revelador de color</span></div>
                  <div className="pas"><span className="pas-num">04</span><span className="pas-text">Pre-blanquejador</span></div>
                  <div className="pas"><span className="pas-num">05</span><span className="pas-text">Blanquejador</span></div>
                  <div className="pas"><span className="pas-num">06</span><span className="pas-text">Fixador</span></div>
                </div>
              </div>
            </div>
          </div>
            </div>

            <div className={"strip-frame " + (active==='contacte' ? 'active' : '')} id="contacte">
              <div className="emulsion-top">KODAK 400</div>
              <div className="frame-counter">04 / 4A</div>
              <div className="page-header">
            <h1 className="page-title">Contacte</h1>
            <p className="page-sub">Troba'ns a Girona.</p>
          </div>

          <div className="contacte-grid">
            <div>
              <div className="dada-bloc">
                <span className="dada-label">Adreça</span>
                <span className="dada-val">Girona<br/><span style={{opacity:0.5,fontSize:'12px'}}>Adreça definitiva pendent</span></span>
              </div>
              <div className="dada-bloc">
                <span className="dada-label">Instagram</span>
                <span className="dada-val"><a href="https://www.instagram.com/elcarretfilmlab/" target="_blank" rel="noopener noreferrer">@elcarretfilmlab</a></span>
              </div>
              <div className="dada-bloc">
                <span className="dada-label">Correu</span>
                <span className="dada-val"><a href="mailto:elcarretfilmlab@gmail.com">elcarretfilmlab@gmail.com</a></span>
              </div>
              <div className="dada-bloc align-start">
                <span className="dada-label" style={{paddingTop:'4px'}}>Horari</span>
                <span className="dada-val">
                  <div className="horari-fila"><span className="horari-dia">Dl – Dv</span><span>10:00 – 19:00</span></div>
                  <div className="horari-fila"><span className="horari-dia">Dissabte</span><span>10:00 – 14:00</span></div>
                  <div className="horari-fila"><span className="horari-dia">Diumenge</span><span>Tancat</span></div>
                </span>
              </div>

              <div className="contacte-nota">
                <p>Acceptem carrets presencialment i per correu postal. Per a enviaments, contacteu primer per correu per coordinar l'entrega i la devolució.</p>
              </div>
            </div>

            <div>
              <div className="map-placeholder">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#98a0a6" strokeWidth="1.2">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <p style={{fontSize:11,color:'var(--muted)',letterSpacing:'0.08em',opacity:0.5}}>Mapa disponible aviat</p>
              </div>
            </div>
          </div>
            </div>

          </div>
        </div>

      </Layout>
    </>
  )
}
