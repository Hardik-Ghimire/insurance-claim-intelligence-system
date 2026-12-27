import Input from '../ui/Input'

export default function LoginForm() {
  return (
    <div className="login-form" role="group" aria-labelledby="login-title">
      <h1 id="login-title">Welcome back</h1>
      <p>Use your registered email to sign in.</p>
      <div className="login-email">
        <Input label="Email address" type="email" autoComplete="username" placeholder="Email address" />
      </div>
      <Input label="Password" type="password" autoComplete="current-password" placeholder="Password" />
      <button type="button" disabled>Log in <span aria-hidden="true">→</span></button>
      <p className="login-note">Demo only &nbsp;·&nbsp; Use email autofill to try a saved login.</p>
    </div>
  )
}
