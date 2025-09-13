import React from "react";
import "./ItemCount.css";

const ItemCount = ({ min = 0, max = 10, setQuantitySelected, count_state }) => {
  const handleIncrement = () => {
    if (count_state < max) setQuantitySelected(count_state + 1);
  };

  const handleDecrement = () => {
    if (count_state > min) setQuantitySelected(count_state - 1);
  };

  return (
    <div className="item-count-container">
      <div className="item-count">
        <button
          onClick={handleDecrement}
          className="count-btn"
          disabled={count_state <= min}
        >
          -
        </button>
        <span className="count-value">{count_state}</span>
        <button
          onClick={handleIncrement}
          className="count-btn"
          disabled={count_state >= max}
        >
          +
        </button>
      </div>


      {count_state <= min && (
        <p className="count-msg warning"> No puedes seleccionar menos de {min}</p>
      )}
      {count_state >= max && (
        <p className="count-msg warning"> Has llegado al límite de stock ({max})</p>
      )}
    </div>
  );
};

export default ItemCount;
