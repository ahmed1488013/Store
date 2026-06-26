
const Mycarproduct = ({ cartItems }) => {
  return (
    <section className="my-cart py-5 mt-5" id="cart">
      <div className="container">
        <h2>عربة التسوق</h2>
        {cartItems.length === 0 ? (
          <p>لم يتم إضافة أي منتجات إلى عربة التسوق بعد.</p>
        ) : (
          <div className="row">
            {cartItems.map((product, index) => (
              <div key={index} className="col-sm-6 col-md-4 col-lg-3 mb-4 my-card">
                <div className="card">
                  <img src={product.image} alt={product.title} className="card-img-top" />
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">Price: ${product.price}</p>
                    <p className="card-text">Category: {product.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Mycarproduct;
