import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import axios from "axios";
import axiosInstance from "../apis/config";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    axiosInstance
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="fw-bold fs-5 text-success">
            {product.price} EGP{" "}
            <span className="text-muted text-decoration-line-through ms-2">
              {Math.round(
                product.price + (product.price * product.discountPercentage) / 100
              )}{" "}
              EGP
            </span>
          </p>

          <p className="text-secondary">{product.description}</p>

          <p>
            <strong>Brand:</strong> {product.brand}
          </p>
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <p>
            <strong>Rating:</strong> {product.rating} ⭐
          </p>
          <p>
            <strong>Stock:</strong>{" "}
            <span
              className={`badge ${
                product.stock > 0 ? "bg-success" : "bg-danger"
              }`}
            >
              {product.stock > 0 ? `${product.stock} available` : "Out of Stock"}
            </span>
          </p>

          <button
        className="btn btn-primary"
        onClick={() =>
          dispatch(addToCart(product))
        }
      >
        Add to Cart
      </button>
        </div>

        <div className="col-md-6 text-center">
          <img
            id="product-img"
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded mb-3"
          />

          <div className="d-flex justify-content-center gap-2 flex-wrap">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`preview-${index}`}
                className="img-thumbnail"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
