import React from 'react';

export default function Cards(props) {
  return (
    <div className="card-wrapper">
      <div className="product">
        <div className="product-inner">
          <div className="front">
            <img src={`./images/${props.image}`} alt="Product" className="product-img" />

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
            <br />
            <hr />
            <p style={{ margin: '10px 0px', color: 'gray', wordBreak: 'break-all' }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
              neque quod asperiores ullam accusantium nesciunt nihil. Velit
              quae facilis ut iste tenetur
            </p>
            <hr />
            <button className="productbutton">ADD TO CART</button>
          </div>
        </div>
      </div>
    </div>
  );
}