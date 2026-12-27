import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import LoginForm from '../../components/auth/LoginForm'
import '../../styles/Login.css'

export default function Login() {
  return (
    <div className="login">
      <header className="login-header">
        <div className="login-brand"><Brand /></div>
        <Link to="/"><span aria-hidden="true">←</span> Back to home</Link>
      </header>
      <main>
        <aside className="login-landscape">
          <h2>Your policy and claims</h2>
          <p>Access your insurance records in one place.</p>
        </aside>
        <LoginForm />
      </main>
    </div>
  )
}
