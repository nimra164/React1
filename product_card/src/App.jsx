import "./App.css";
import headphoneImg from "./assets/wireless headphone.png";
import watch from "./assets/smart watch.png";
import game from "./assets/gaming mouse.png";

function App() {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      desc: "Immersive sound with noise cancellation.",
      price: "$199",
      img: headphoneImg,
    },
    {
      id: 2,
      title: "Smart Watch",
      desc: "Track your fitness and stay connected.",
      price: "$149",
      img: watch,
    },
    {
      id: 3,
      title: "Gaming Mouse",
      desc: "High precision with RGB lighting.",
      price: "$79",
      img: game,
    },
  ];

  return (
    <div className="app">
      <div className="card-container">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.img} alt={p.title} className="product-img" />
            <h2 className="product-title">{p.title}</h2>
            <p className="product-desc">{p.desc}</p>
            <p className="product-price">{p.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
