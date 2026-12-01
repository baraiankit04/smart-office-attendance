import { useState } from 'react'
import { X, LockKeyhole, Delete } from 'lucide-react'
export default function PinModal({ employee, onClose, onSuccess }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  function addDigit(d) { if (pin.length < 4) { setPin(v => v + d); setError('') } }
  function submit() { if (pin.length !== 4) return setError('4-digit PIN enter karein.'); if (pin !== employee.pin) { setPin(''); return setError('PIN galat hai. Dobara try karein.') } onSuccess(employee) }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="pin-modal"><button className="modal-close" onClick={onClose}><X size={19}/></button><div className="pin-avatar"><img src={employee.photo} alt=""/></div><h2>Welcome, {employee.name.split(' ')[0]}</h2><p className="muted">Apna 4-digit PIN enter karein</p><div className="pin-dots">{[0,1,2,3].map(i => <span key={i} className={pin.length > i ? 'pin-filled' : ''}/>)}</div>{error && <p className="form-error">{error}</p>}<div className="keypad">{['1','2','3','4','5','6','7','8','9','clear','0','back'].map(k => <button key={k} onClick={() => k === 'clear' ? setPin('') : k === 'back' ? setPin(v => v.slice(0,-1)) : addDigit(k)}>{k === 'clear' ? 'C' : k === 'back' ? <Delete size={19}/> : k}</button>)}</div><button className="btn-primary full-btn" onClick={submit}><LockKeyhole size={17}/> Verify PIN</button></div></div>
}
