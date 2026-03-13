import styles from "./echoes-collection.module.css";
import miracles from "../../data/data";
import Card from "../Card";

const EchoesCollection = (showMore) => {
  return (
    <>
      {showMore && (
        <div className={styles.echo}>
          <h3 className={styles.title}>Echoes Collection</h3>
          <div className={styles.more}>
            {miracles
              .filter((item) => item.category === "heavenly echoes")
              .map((item, index) => (
                <Card miracle={item} key={index} />
              ))}
          </div>
        </div>
      )}
    </>
  );
};

export default EchoesCollection;
