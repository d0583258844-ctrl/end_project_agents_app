import './App.css'
import NavBar from './components/NavBar'
import { Routes, Route } from 'react-router-dom'


import LoginPage from './pages/LoginPage.tsx'
import CSVUploadPage from './pages/CSVUploadPage.tsx'
import AdminDashboard from './pages/AdminDashboard.tsx'
import DashboardAgent from './pages/DashboardAgent.tsx'
import HomePage from './pages/Home.tsx'
// import NotFoundPage from './pages/NotFoundPage.tsx'
// import ReportNew from './pages/ReportNew.tsx';
// import MyReports from './pages/MyReports.tsx';
// import AdminUsers from './pages/AdminUsers.tsx';
// import AdminReports from './pages/AdminReports.tsx';


function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/login' element={<LoginPage />} />

        <Route path='/agent/dashboard' element={<DashboardAgent />} />
        <Route path='/admin/dashboard' element={<AdminDashboard />} />
        <Route path='/agent/csv' element={<CSVUploadPage />} />
        <Route path='*' element={<HomePage />} />

      </Routes>
    </>
  )
}

export default App
