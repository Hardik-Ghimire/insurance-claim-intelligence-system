import Brand from '../../components/Brand'
import LoginForm from '../../components/auth/LoginForm'
import '../../styles/Login.css'

export default function Login() {
  return (
    <main className="login">
      <header className="login-brand">
        <Brand />
      </header>
      <aside className="login-landscape">
        <h2>Your policies.<br />Your claims.<br />One place.</h2>
      </aside>
      <div className="login-panel">
        <LoginForm />
      </div>
    </main>
  )
}
