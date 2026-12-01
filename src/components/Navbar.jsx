import { NavLink, useNavigate } from 'react-router-dom'
import { ClipboardCheck, LayoutDashboard, Users, LogOut } from 'lucide-react'
export default function Navbar() {
  const navigate = useNavigate()
  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`
  const admin = sessionStorage.getItem('soa_admin') === 'yes'
  return <header className="topbar"><div className="topbar-inner"><button className="brand" onClick={() => navigate('/')}><span className="brand-icon"><ClipboardCheck size={21}/></span><span>Office<span className="brand-light">Flow</span></span></button><nav className="nav-links"><NavLink to="/" end className={linkClass}>Attendance</NavLink><NavLink to="/admin" className={linkClass}>Dashboard</NavLink><NavLink to="/manage" className={linkClass}>Employees & Settings</NavLink></nav><div className="topbar-right"><span className="live-dot"/> <span className="online-label">Office portal</span>{admin && <button className="logout-btn" title="Admin logout" onClick={() => { sessionStorage.removeItem('soa_admin'); navigate('/') }}><LogOut size={17}/></button>}</div></div></header>
}
