import styles from "./heavenly-echoes.module.css";
import Button from "../Button";
import { useState } from "react";
import EchoesCollection from "../EchoesCollection";

const HeavenlyEchoes = () => {
  const [showEchoes, setShowEchoes] = useState(false);

  return (
    <>
      {!showEchoes ? (
        <div className={styles.heavenly}>
          <p className={styles.item}>The mountains are calling</p>
          <p className={styles.item}>Beneath the snow, voices rest</p>
          <p className={styles.item}>Touch to hear the echoes</p>
          <p className={styles.item}>Press to begin the journey</p>
          <Button showMore={setShowEchoes} details={showEchoes}/>
        </div>
      ) : (
        <EchoesCollection showMore={setShowEchoes} />
      )}
    </>
  );
};

export default HeavenlyEchoes;
