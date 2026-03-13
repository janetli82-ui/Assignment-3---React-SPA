import styles from "./show-more-contents.module.css";
import { getImageURL } from "../../utils/function";

const ShowMoreContents = ({miracle, setShowMoreContents}) => {
  return (
    <>
      <div className={styles.content}>
        <div className={styles.container}>
          <h3>{miracle.name}</h3>
          <img src={getImageURL(miracle.img)} alt="miracle.img" />
          <p>BuildDate: {miracle.buildDate} </p>
          <p>Ticket: {miracle.ticket}</p>
          <p>Description: {miracle.history}</p>
          <button className={styles.button} onClick={() =>setShowMoreContents(false)}>Close</button>
        </div>
      </div>
    </>
  );
};

export default ShowMoreContents;
