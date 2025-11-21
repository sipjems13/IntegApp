import { useState } from "react";
import "./Banico.css";
import aliodas from './assets/aliodas.jpg';

export default function Shopping() {
  const [category, setCategory] = useState("PC Parts");

  const prod = {
    "PC Parts": [
      { name: "Ryzen 6600h", price: "$10000", image: "" },
      { name: "Ryzen 7000", price: "$30000", image: "" },
    ],
    Shoes: [
      { name: "Aliodas 32s", price: "$450", image: "" },
      { name: "Kike Air Jodak", price: "$600", image: "" },
    ],
    "Game Items": [
      { name: "Ecoin", price: "$250", image: "" },
      { name: "Steam Points", price: "$500", image: "" },
    ],
  };

  return (
    <div className="container">
      <div className="buttons">
        <button onClick={() => setCategory("PC Parts")}>PC Parts</button>
        <button onClick={() => setCategory("Game Items")}>Game Items</button>
        <button onClick={() => setCategory("Shoes")}>Shoes</button>
      </div>

      <div className="products">
        {prod[category].map((p, i) => (
          <div key={i} className="product-card">
            <img src={aliodas} alt={"Aliodas 32s"} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button className="buy-button">Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
}