import styles from "./navigation.module.css"


const Navigation = ({page, updateFunction}) => {
 
  return(
    <div className={styles.nav}>
      <button className={`${styles.button} ${page === null ? styles.active : ""}`} onClick={()=>updateFunction(null)}>Home</button>
      <button className={`${styles.button} ${page === "Earthly Palaces" ? styles.active : ""}`} onClick={()=>updateFunction("Earthly Palaces")}>Earthly Palaces</button>
      <button className={`${styles.button} ${page === "Heavenly Echoes" ? styles.active : ""}`} onClick={()=>updateFunction("Heavenly Echoes")}>Heavenly Echoes</button>
    </div>
  )
}

export default Navigation