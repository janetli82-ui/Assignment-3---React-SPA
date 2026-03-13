import styles from "./header.module.css"
import Navigation from "../Navigation"


const Header = ({page, setPage}) => {
  
  return(
    <header className={styles.header}>
      <h1 className={styles.header_title}>
       {page || "The Chinese Miracles"} 
      </h1>
      <Navigation page={page} updateFunction={setPage}/>
    </header>
  )
}

export default Header