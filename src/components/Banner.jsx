import person from "../assets/images/person.png"

const Banner = () => {
  return (
  <section className="container">
    <div className="banner">
      <div className="banner-left">
        <h1 className="banner-title">Learn Spanish Online from Native Teachers</h1>
        <p className="banner-desc">Grow your confidence in Spanish conversation, grammar and reading with live, online classNamees, professional teachers and a schedule that suits you.</p>
        <a className="btn" href="#" title="#">Get Started</a>
      </div>
      <img className="banner-right" src={person} alt="man" />
    </div>
  </section>
  )
}

export default Banner