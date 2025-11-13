import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import axios from "axios";
import axiosInstance from "../apis/config";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const limit = 12;
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance
      .get(`/products?limit=${limit}&skip=${skip}`)
      .then((res) => {
        if (skip === 0) {
          setProducts(res.data.products);
        } else {
          setProducts((prev) => [...prev, ...res.data.products]);
        }
        setTotal(res.data.total);
      });
  }, [skip]);

  const truncateText = (text, length) => {
    if (!text) return "";
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <div className="container text-center my-5">
        <h2 className="text-3xl font-bold my-5">Products List</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {products.map((product) => (
          <div className="col  my-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
              />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{truncateText(product.description, 40)}</p>
                <span
                  className={`badge mb-2 ${
                    product.stock > 0 ? "bg-success" : "bg-danger"
                  }`}
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
                <p className="fw-bold">${product.price}</p>


                <br />
                <div className="d-flex justify-content-around">
                    <Link to={`/products/${product.id}`} className="btn btn-primary">
                    View Details
                    </Link>
                    <Link to={``} className="btn btn-primary" onClick={() => dispatch(addToCart(product)) }>
                    Add to Cart
                    </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
            {products.length < total && (
        <div className="text-center mt-4">
          <button
            className="btn btn-outline-primary"
            onClick={() => setSkip(skip + limit)}
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductsList;
