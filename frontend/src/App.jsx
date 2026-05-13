import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/products"
        );

        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1 className="title">E-Commerce Products</h1>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product._id}>
            <img
              src={`/${product.image}`}
              alt={product.name}
              className="image"
            />

            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <h3>${product.price}</h3>

            <p>Category: {product.category}</p>

            <p>Stock: {product.countInStock}</p>

            <button>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;