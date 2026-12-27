import LoginForm from '../../components/auth/LoginForm'
import '../../styles/Login.css'

export default function Login() {
  return (
    <main className="login">
      <header className="login-brand">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <path fill="#a83e2f" d="M22 1 41 8v13Q40 36 22 43 4 36 3 21V8Z" />
          <path fill="#fff6e6" d="m7 27 11-16 6 9 4-6 10 13-10-7-4 6-6-8Z" />
          <circle cx="28" cy="10" r="2.6" fill="#ffcc84" />
        </svg>
        Claimwise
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
