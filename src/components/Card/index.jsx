import styles from "./card.module.css";
import { getImageURL } from "../../utils/function.js";
import { useState } from "react";
import ShowMoreContents from "../ShowMoreContents/index.jsx";

const Card = ({ miracle }) => {
  const [showMoreContents, setShowMoreContents] = useState(false);
  let { name, img, location } = miracle;
  const handleClick = () => {
    setShowMoreContents(!showMoreContents);
  };
  return (
    <>
      {!showMoreContents ? (
        <div className={styles.card} onClick={handleClick}>
          <h3>{name}</h3>
          <img src={getImageURL(img)} alt={name} />
          <p>Location: {location}</p>
        </div>
      ) : (
        <ShowMoreContents
          miracle={miracle}
          setShowMoreContents={setShowMoreContents}
        />
      )}
    </>
  );
};

export default Card;
