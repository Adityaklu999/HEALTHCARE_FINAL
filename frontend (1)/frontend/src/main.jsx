import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import PatientDashboardPage from './PatientDashboardPage'
import AdminDashboardPage from './AdminDashboardPage'
import DoctorDashboardPage from './DoctorDashboardPage'
import AddDoctor from './AddDoctor'
import UserManagement from './UserManagement'
import BookAppointment from './BookAppointment'
import MyAppointments from './MyAppointments'
import MedicalRecords from './MedicalRecords'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>} />
      <Route path='/patient-dashboard' element={<PatientDashboardPage/>} />
      <Route path='/admin-dashboard' element={<AdminDashboardPage/>} />
      <Route path='/doctor-dashboard' element={<DoctorDashboardPage/>} />
      <Route path='/Dashboard' element={<PatientDashboardPage/>} /> {/* Fallback for old route */}
      <Route path='/add-doctor' element={<AddDoctor/>} />
      <Route path='/user-management' element={<UserManagement/>} />
      <Route path='/book-appointment' element={<BookAppointment/>} />
      <Route path='/my-appointments' element={<MyAppointments/>} />
      <Route path='/view-appointments' element={<MyAppointments/>} />
      <Route path='/medical-records' element={<MedicalRecords/>} />
    </Routes>
  </BrowserRouter>
)
