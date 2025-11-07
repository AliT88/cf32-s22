

const CountriesItem = (probs) => {
  const {country} = probs
  return (
    <li className="gallery-item">
      <img src={country.src} alt="Mexico" />
      <div className="gallery-item-text">
        <h3 className="gallery-h3">{country.title}</h3>
        <p className="gallery-item-desc">{country.desc}</p>
      </div>
    </li>
  )
}

export default CountriesItem