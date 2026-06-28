import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">Missão</div>
      <nav className="site-nav">
        <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/">
          Início
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/invite">
          Convite
        </NavLink>
      </nav>
    </header>
  )
}
