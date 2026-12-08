import { useState } from "react"
import { nav, portfolio } from "../data/portfolio"

export default function Header() {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#top">
        {portfolio.name}
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className={open ? "site-nav open" : "site-nav"}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a className="nav-cv" href={portfolio.cvUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
          CV
        </a>
      </nav>
    </header>
  )
}
