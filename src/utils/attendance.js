import { getRecords, saveRecords, getSettings, todayKey } from './storage'

export function getEmployeeToday(employeeId) {
  return getRecords().filter(r => r.employeeId === employeeId && r.date === todayKey())
}
export function getOpenSession(employeeId) {
  return getEmployeeToday(employeeId).find(r => !r.checkOutAt)
}
export function distanceInMeters(lat1, lon1, lat2, lon2) {
  const toRad = n => n * Math.PI / 180
  const R = 6371000
  const dLat = toRad(lat2-lat1), dLon = toRad(lon2-lon1)
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}
export function verifyOfficeLocation(position) {
  const s = getSettings()
  if (s.latitude === '' || s.longitude === '') return { ok: false, message: 'Admin ne abhi office GPS location set nahi ki hai.' }
  const accuracy = position.coords.accuracy
  if (accuracy > Number(s.maxAccuracy)) return { ok: false, message: `GPS accuracy weak hai (${Math.round(accuracy)}m). Open area mein dobara try karein.` }
  const distance = distanceInMeters(Number(s.latitude), Number(s.longitude), position.coords.latitude, position.coords.longitude)
  if (distance > Number(s.radius)) return { ok: false, message: `Aap office se ${Math.round(distance)}m door hain. Allowed radius ${s.radius}m hai.` }
  return { ok: true, distance: Math.round(distance), accuracy: Math.round(accuracy) }
}
export function markAttendance(employee, position) {
  const records = getRecords()
  const open = getOpenSession(employee.id)
  const now = new Date().toISOString()
  const location = { latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: Math.round(position.coords.accuracy) }
  if (open) {
    const updated = records.map(r => r.id === open.id ? { ...r, checkOutAt: now, checkOutLocation: location } : r)
    saveRecords(updated)
    return 'checked-out'
  }
  const settings = getSettings()
  const [hours, minutes] = settings.lateAfter.split(':').map(Number)
  const lateLimit = new Date(); lateLimit.setHours(hours, minutes, 0, 0)
  records.push({ id: crypto.randomUUID(), employeeId: employee.id, employeeName: employee.name, date: todayKey(), checkInAt: now, checkOutAt: null, checkInLocation: location, checkOutLocation: null, late: new Date(now) > lateLimit })
  saveRecords(records)
  return 'checked-in'
}
export function minutesWorked(sessions) {
  return sessions.reduce((total, r) => r.checkOutAt ? total + Math.max(0, (new Date(r.checkOutAt)-new Date(r.checkInAt))/60000) : total, 0)
}
export function formatHours(minutes) { return `${Math.floor(minutes/60)}h ${Math.round(minutes%60)}m` }
export function formatTime(value) { return value ? new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—' }
