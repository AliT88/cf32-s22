import { countriesItems } from "../utils/index.js"
import CountriesItem from "./CountriesItem.jsx"

const Countries = () => {
  return (
  <section className="container">
    <div className="countries">
      <h2 className="countries-title">Truly Experience Foreign Countries</h2>
      <p className="countries-desc">Travel around the world and meet millions of spanish speaking perople</p>
      <ul className="gallery">
        {
          countriesItems.map((item) => <CountriesItem country={item}/>)
        }
      </ul>
    </div>
  </section>
  )
}

export default Countries