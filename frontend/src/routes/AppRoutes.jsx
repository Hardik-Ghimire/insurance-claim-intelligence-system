import Login from '../pages/auth/Login'
import { Link, Route, Routes } from 'react-router-dom'
import Home from '../pages/public/Home'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home />} />
      <Route path="*" element={<main>Page not found. <Link to="/">Return home</Link></main>} />
    </Routes>
  )
}
