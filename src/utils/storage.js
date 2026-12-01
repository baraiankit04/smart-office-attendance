const EMPLOYEES_KEY = 'soa_employees_v1'
const RECORDS_KEY = 'soa_records_v1'
const SETTINGS_KEY = 'soa_settings_v1'

const starterEmployees = [
  { id: 'EMP001', name: 'Rahul Sharma', pin: '1234', photo: 'https://i.pravatar.cc/160?img=12', active: true },
  { id: 'EMP002', name: 'Priya Verma', pin: '2345', photo: 'https://i.pravatar.cc/160?img=47', active: true },
  { id: 'EMP003', name: 'Amit Kumar', pin: '3456', photo: 'https://i.pravatar.cc/160?img=13', active: true },
  { id: 'EMP004', name: 'Neha Singh', pin: '4567', photo: 'https://i.pravatar.cc/160?img=44', active: true },
  { id: 'EMP005', name: 'Vikas Patel', pin: '5678', photo: 'https://i.pravatar.cc/160?img=14', active: true },
  { id: 'EMP006', name: 'Sneha Gupta', pin: '6789', photo: 'https://i.pravatar.cc/160?img=45', active: true }
]
const defaultSettings = { officeName: 'My Office', latitude: '', longitude: '', radius: 100, maxAccuracy: 100, lateAfter: '09:30' }

function read(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback }
  catch { return fallback }
}
export function getEmployees() { return read(EMPLOYEES_KEY, null) ?? (saveEmployees(starterEmployees), starterEmployees) }
export function saveEmployees(value) { localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(value)) }
export function getRecords() { return read(RECORDS_KEY, []) }
export function saveRecords(value) { localStorage.setItem(RECORDS_KEY, JSON.stringify(value)) }
export function getSettings() { return { ...defaultSettings, ...read(SETTINGS_KEY, {}) } }
export function saveSettings(value) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(value)) }
export function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
export function makeId() { return `EMP${String(Date.now()).slice(-6)}` }
