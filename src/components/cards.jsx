import React, { useState } from 'react';

export default function Cards(props) {

  
  const [likes, setLikes] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="card-wrapper">
      <div className="product">
        <div className="product-inner">
          <div className="front">
            <img
              src={`${process.env.PUBLIC_URL}/images/${props.image}`}
              alt="Product"
              className="product-img"
            />

            <div className="product-info-bar">
              <div className="left-info">
                <span className="price">{props.price}$</span>
                <ul className="stars">
                  <li className="fa fa-star star-filled"></li>
                  <li className="fa fa-star star-filled"></li>
                  <li className="fa fa-star star-filled"></li>
                </ul>
              </div>
              <div className="right-info">
                <span className="fasion">fasion</span>
              </div>
            </div>
          </div>

          <div className="back">
            <h2>special of birds</h2>
            <div className="rating">
              <ul>
                <li><i className="fa fa-star productstar"></i></li>
                <li><i className="fa fa-star productstar"></i></li>
                <li><i className="fa fa-star productstar"></i></li>
                <li><i className="fa fa-star-o productstar"></i></li>
              </ul>
              <span>(3 star rating)</span>
            </div>

            <h4>sex:</h4>
            <ul className="size">
              <li>male</li>
              <li>female</li>
            </ul>

            <hr />
            <p className="product-desc">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
              neque quod asperiores ullam accusantium nesciunt nihil. Velit
              quae facilis ut iste tenetur
            </p>
            <hr />

            <div className="quantity-box">

              <div className="qty-controls">
                <button type="button" className="qty-btn"
                  onClick={() => {
                    if (quantity > 1) setQuantity(quantity - 1);
                  }}
                >-</button>

                <span className="qty-value">{quantity}</span>

                <button type="button"className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>

              <span className="total-price">Total: {Number(props.price) * quantity}</span>

            </div>

            <div className="back-actions">
              <button
                // عملت اسم الكلاس متغير لايك و لايكد لان في ستايل رح يتغير
                type="button"
                className={`like-btn ${likes > 0 ? 'liked' : ''}`}
                onClick={() => setLikes((prev) => prev + 1)}
              >
                <i className="fa fa-heart"></i> Like {likes}
              </button>

              <button type="button" className="productbutton">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}