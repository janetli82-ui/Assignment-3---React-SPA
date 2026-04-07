import styles from "./earthly-palaces.module.css";
import { getEarthlyPalaces } from "../../data/data";
import Card from "../Card";


const EarthlyPalaces = () => {
  return (
        <div className={styles.palace}>
          {getEarthlyPalaces().map((item, index) => (
              <Card miracle={item} key={index} />
          ))}
        </div>
  );
};

export default EarthlyPalaces;
