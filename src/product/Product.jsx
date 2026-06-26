import { useState, useEffect } from "react";
import "./product.css";
import { Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Zoom } from "react-awesome-reveal"; // استيراد Zoom من مكتبة react-awesome-reveal

const ProductDisplay = () => {
  const [ourProducts, setProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]); 
  const [selectedCategory, setSelectedCategory] = useState(null); 

  const getAllproducts = async () => {
    await fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => setProducts(res));
  };

  useEffect(() => {
    getAllproducts();
  }, []);

  const getCategory = async () => {
    await fetch("https://fakestoreapi.com/products/categories")
      .then((res) => res.json())
      .then((res) => setCategory(res));
  };

  useEffect(() => {
    getCategory();
  }, []);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName); 
    const filtered = ourProducts.filter(
      (product) => product.category === categoryName
    );
    if (categoryName === "all") {
      setFilteredProducts(ourProducts);
    } else {
      setFilteredProducts(filtered); 
    }
  };

  const productsToDisplay = selectedCategory ? filteredProducts : ourProducts; 

  return (
    <section className="product-display py-5" id="product">
      <div className="container">
        <div className="filter mb-4">
          <Badge
            pill
            bg="primary"
            onClick={() => handleCategoryClick("all")} 
            style={{ cursor: "pointer" }}>
            All
          </Badge>
          {category.map((item, index) => (
            <Badge
              key={index}
              pill
              bg="primary"
              onClick={() => handleCategoryClick(item)} 
              style={{ cursor: "pointer" }}>
              {item}
            </Badge>
          ))}
        </div>
        <div className="row">
          {productsToDisplay &&
            productsToDisplay.map((product) => (
              <div
                key={product.id}
                className="col-sm-6 col-md-4 col-lg-3 mb-4 my-card">
                <Zoom> {/* تطبيق تأثير Zoom */}
                  <Link to={`/products/${product.id}`}>
                    <div className="card">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="card-img-top"
                      />
                      <div className="card-body">
                        <p className="card-text">Price: ${product.price}</p>
                        <p className="card-text">Category: {product.category}</p>
                        <p className="card-text">
                          Rating: {product.rating.rate} / 5
                        </p>
                        <p className="card-text">
                          {product.rating.count} reviews
                        </p>
                      </div>
                    </div>
                  </Link>
                </Zoom>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProductDisplay;
