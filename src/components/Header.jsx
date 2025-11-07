import { menuItems } from "../utils/index.js"

const Header = () => {
  return (
  <header className="container">
    <div className="navbar">
      <div className="main-menu">
        <ul className="list">
          {
            menuItems.map((item) => <li className="list-item">{item}</li>)
          }
        </ul>
      </div>
      <a className="btn" href="#" title="#">Get Started</a>
    </div>
  </header>
  )
}

export default Header