import React from 'react'
import useFilmStrip from '../hooks/useFilmStrip'

export default function FilmStrip({ currentPage }) {
  const { frames } = useFilmStrip(currentPage)

  return (
    <aside className="filmstrip" aria-hidden="true">
      <div className="frames">
        {frames.map((state, i) => (
          <div key={i} className={`film-frame ${state}`} data-n={i}>
            <div className="frame-inner" />
            <div className="frame-number">{i}</div>
          </div>
        ))}
      </div>
      <div className="filmstrip-label">CARRET · GIRONA · 35mm</div>
    </aside>
  )
}
