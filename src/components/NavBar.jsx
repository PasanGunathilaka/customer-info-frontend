import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className="nav">
      <div className="nav__inner">
        <NavLink to="/" className="nav__brand">CustomerInfo</NavLink>
        <div className="nav__links">
          <NavLink to="/" end className={({ isActive }) => 'nav__link' + (isActive ? ' active' : '')}>Dashboard</NavLink>
          <NavLink to="/customers" className={({ isActive }) => 'nav__link' + (isActive ? ' active' : '')}>Customers</NavLink>
        </div>
      </div>
    </nav>
  )
}
