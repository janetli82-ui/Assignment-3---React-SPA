import styles from "./echoes-collection.module.css";
import { getHeavenlyEchoes } from "../../data/data";
import Card from "../Card";

const EchoesCollection = () => {
  return (
    <>
        <div className={styles.echo}>
          <h3 className={styles.title}>Echoes Collection</h3>
          <div className={styles.more}>
            {getHeavenlyEchoes().map((item, index) => (
                <Card miracle={item} key={index} />
              ))}
          </div>
        </div>
    </>
  );
};

export default EchoesCollection;
