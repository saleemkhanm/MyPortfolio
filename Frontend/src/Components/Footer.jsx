import { portfolio } from "../data/portfolio"

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {portfolio.name} · {portfolio.location}
      </p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
