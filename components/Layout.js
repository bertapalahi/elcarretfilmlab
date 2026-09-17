import Sidebar from './Sidebar'

export default function Layout({ children, active = 'home' }) {
  return (
    <div className="site">
      <Sidebar active={active} />
      <main>
        {children}
      </main>
    </div>
  )
}
