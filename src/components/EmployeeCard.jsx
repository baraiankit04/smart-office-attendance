import { Clock, CheckCircle2, Circle } from 'lucide-react'
export default function EmployeeCard({ employee, working, completed, onClick }) {
  return <button className="employee-card" onClick={onClick}><div className="employee-photo-wrap"><img src={employee.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}`} alt={employee.name} className="employee-photo"/><span className={`presence-dot ${working ? 'presence-working' : ''}`}/></div><div className="employee-card-info"><strong>{employee.name}</strong><small>{employee.id}</small></div><div className="employee-status">{working ? <><Clock size={14}/> Working</> : completed ? <><CheckCircle2 size={14}/> Completed</> : <><Circle size={14}/> Not marked</>}</div></button>
}
