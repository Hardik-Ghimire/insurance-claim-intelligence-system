import Input from '../ui/Input'

export default function LoginForm() {
  return (
    <div className="login-form" role="group" aria-labelledby="login-title">
      <h1 id="login-title">Welcome back</h1>
      <p>Sign in to your Claimwise account.</p>
      <Input label="Email address" type="email" autoComplete="username" placeholder="you@example.com" />
      <Input label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" />
      <div className="login-options">
        <label><input type="checkbox" /> Remember me</label>
        <button type="button" disabled>Forgot password?</button>
      </div>
      <button className="login-submit" type="button" disabled>Sign in</button>
      <div className="login-register">
        New to Claimwise? <button type="button" disabled>Create an account</button>
      </div>
    </div>
  )
}
