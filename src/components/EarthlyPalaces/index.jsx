import styles from "./earthly-palaces.module.css";
import miracles from "../../data/data.js";
import Card from "../Card";


const EarthlyPalaces = () => {
  return (
        <div className={styles.palace}>
          {miracles
            .filter((item) => item.category === "earthly palaces")
            .map((item, index) => (
              <Card miracle={item} key={index} />
            ))}
        </div>
  );
};

export default EarthlyPalaces;
