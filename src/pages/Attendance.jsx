import { useMemo, useState } from 'react'
import { Search, MapPin, ShieldCheck, Clock3, RefreshCw } from 'lucide-react'
import EmployeeCard from '../components/EmployeeCard'
import PinModal from '../components/PinModal'
import { getEmployees, getRecords, getSettings, todayKey } from '../utils/storage'
import { getOpenSession, getEmployeeToday, markAttendance, verifyOfficeLocation, minutesWorked, formatHours } from '../utils/attendance'
export default function Attendance() {
  const [employees, setEmployees] = useState(getEmployees().filter(e => e.active))
  const [records, setRecords] = useState(getRecords())
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)
  const settings = getSettings()
  const today = todayKey()
  const present = new Set(records.filter(r => r.date === today).map(r => r.employeeId)).size
  const filtered = useMemo(() => employees.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase())), [employees, search])
  function refresh() { setEmployees(getEmployees().filter(e => e.active)); setRecords(getRecords()) }
  function locateAndMark(employee) {
    if (!navigator.geolocation) { setMessage({ type: 'error', text: 'Is device mein GPS available nahi hai.' }); return }
    setBusy(true)
    navigator.geolocation.getCurrentPosition(position => {
      const result = verifyOfficeLocation(position)
      if (!result.ok) { setMessage({ type: 'error', text: result.message }); setBusy(false); return }
      try { const action = markAttendance(employee, position); setMessage({ type: 'success', text: action === 'checked-in' ? 'Check In successful! Have a productive day.' : 'Check Out successful! Have a good day.' }); setSelected(null); refresh() }
      catch { setMessage({ type: 'error', text: 'Attendance save nahi ho payi. Dobara try karein.' }) }
      setBusy(false)
    }, error => { const text = error.code === 1 ? 'GPS permission allow karein.' : error.code === 2 ? 'GPS location nahi mil rahi. Open area mein try karein.' : 'GPS request timeout. Dobara try karein.'; setMessage({ type: 'error', text }); setBusy(false) }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 })
  }
  return <main className="page-shell"><section className="welcome-banner"><div><span className="eyebrow">EMPLOYEE ATTENDANCE PORTAL</span><h1>Good day. Ready to <span>check in?</span></h1><p>Select your profile to record your attendance securely.</p></div><div className="welcome-date"><Clock3 size={17}/>{new Date().toLocaleDateString('en-IN',{ weekday:'long', day:'numeric', month:'long', year:'numeric' })}</div></section>
    {message && <div className={`alert ${message.type}`}>{message.text}<button onClick={() => setMessage(null)}>×</button></div>}
    <section className="quick-stats"><div className="quick-stat"><span className="quick-icon blue-bg"><MapPin size={18}/></span><div><small>Office location</small><strong>{settings.latitude && settings.longitude ? 'GPS configured' : 'Not configured'}</strong></div></div><div className="quick-stat"><span className="quick-icon green-bg"><ShieldCheck size={18}/></span><div><small>Present today</small><strong>{present} / {employees.length} employees</strong></div></div><div className="quick-stat"><span className="quick-icon orange-bg"><Clock3 size={18}/></span><div><small>Attendance radius</small><strong>{settings.radius} meters</strong></div></div></section>
    <section className="section-heading"><div><h2>Select your profile</h2><p>Tap your photo and verify your PIN to continue.</p></div><button className="icon-button" onClick={refresh} title="Refresh"><RefreshCw size={17}/></button></section>
    <div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee by name or ID..."/></div>
    <section className="employee-grid">{filtered.map(employee => { const sessions = getEmployeeToday(employee.id); return <EmployeeCard key={employee.id} employee={employee} working={!!getOpenSession(employee.id)} completed={sessions.length > 0 && sessions.every(s => s.checkOutAt)} onClick={() => { setMessage(null); setSelected(employee) }}/> })}{filtered.length === 0 && <div className="empty-state">No employees found.</div>}</section>
    <p className="security-note"><ShieldCheck size={15}/> Attendance is available only within the configured office GPS radius.</p>
    {selected && <PinModal employee={selected} onClose={() => setSelected(null)} onSuccess={(employee) => { setSelected(null); locateAndMark(employee) }}/>} 
    {busy && <div className="modal-backdrop"><div className="loading-card"><div className="spinner"/><strong>Verifying your office location...</strong><span>Please allow GPS access when prompted.</span></div></div>}
  </main>
}
