import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Attendance from './pages/Attendance'
import Dashboard from './pages/Dashboard'
import Management from './pages/Management'
export default function App(){return <BrowserRouter><Navbar/><Routes><Route path="/" element={<Attendance/>}/><Route path="/admin" element={<Dashboard/>}/><Route path="/manage" element={<Management/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><footer className="footer">© {new Date().getFullYear()} OfficeFlow Attendance <span>Simple attendance management</span></footer></BrowserRouter>}
