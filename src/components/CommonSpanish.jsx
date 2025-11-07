import { commonSpanishItems } from "../utils/index.js"

const CommonSpanish = () => {
  return (
    <section className="container">
    <h2>Common Spanish phrases</h2>
    <p>There are some common Spanish phrases that can help you go from zero to 60 in your</p>
    <ul>
      {
        commonSpanishItems.map((item) => {
          return (
            <li>
              {
                item.startsWith("How") ? 
                <>{item.slice(0, 12)} <span className="red-text">{ item.slice(13,-1) }</span></>
                : item
              }
            </li>
          )
        })
      }
    </ul>
  </section>
  )
}

export default CommonSpanish