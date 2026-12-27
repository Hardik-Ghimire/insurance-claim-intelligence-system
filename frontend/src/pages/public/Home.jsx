import { Link } from 'react-router-dom'
import Brand from '../../components/Brand'
import '../../styles/Home.css'

const services = [
  ['Coverage', 'View your policy', 'Check coverage, premiums and renewal dates.'],
  ['Submission', 'Submit a claim', 'Add treatment details and supporting records.'],
  ['Claim status', 'Track progress', 'See what’s been reviewed and what’s next.'],
]

function Arrow({ diagonal = false }) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path transform={diagonal ? 'rotate(-45 10 10)' : undefined}
        d="M2 10h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

export default function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <div className="home-brand"><Brand /></div>
        <div className="home-region">Insurance services <span>/</span> Nepal</div>
        <Link className="home-action" to="/login">Sign in <Arrow diagonal /></Link>
      </header>
      <main>
        <div className="home-hero">
          <div className="home-eyebrow">Member portal</div>
          <h1>Your policy.<br />Your next step.</h1>
          <p>Check your cover, send a receipt or see where your claim stands.</p>
          <Link className="home-action" to="/login">Access my account <Arrow /></Link>
        </div>
        <nav className="home-services" aria-label="Member services">
          {services.map(([category, title, description]) => (
            <Link to="/login" key={category}>
              <div className="home-eyebrow">{category}</div>
              <h2>{title}<Arrow diagonal /></h2>
              <p>{description}</p>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  )
}
