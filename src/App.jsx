import { useState } from "react"
import Header from "./components/Header"
import Home from "./components/Home"
import EarthlyPalaces from "./components/EarthlyPalaces"
import HeavenlyEchoes from "./components/HeavenlyEchoes"
import Footer from "./components/Footer"
import "./global.css"



function App() {
  const [page, setPage] = useState(null)
 
 
  return (
    <>
      <Header page={page} setPage={setPage}/>
      {!page && <Home />}
      {page === "Earthly Palaces" && <EarthlyPalaces />}
      {page === "Heavenly Echoes" && <HeavenlyEchoes />}
      <Footer />
    </>
  )
}

export default App
