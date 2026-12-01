import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  )
}
