import Sidebar from './Sidebar'
import FilmStrip from './FilmStrip'

export default function Layout({ children, active = 'home' }) {
  return (
    <div className="site">
      <Sidebar active={active} />
      <main>
        {children}
      </main>
      <FilmStrip currentPage={active} />
    </div>
  )
}
