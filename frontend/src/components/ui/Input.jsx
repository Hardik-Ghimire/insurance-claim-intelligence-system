export default function Input({ label, ...props }) {
  return (
    <label className="login-field">
      {label}
      <input {...props} />
    </label>
  )
}
