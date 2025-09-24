import React, { useState } from "react";


function Product({product, addToCart}) {
  return (
    <div>
      {product.name} - {product.price}đ
      <button onClick={() => addToCart(product)}>Thêm</button>
    </div>
  );
}

function ShoppingCart() {
  const products = [
    {id: 1, name: "Sữa tươi", price: 20000},
    {id: 2, name: "Rau cải", price: 10000},
    {id: 3, name: "Dầu ăn", price: 50000},
    {id: 4, name: "Mì tôm", price: 3000}
  ];
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h3>Sản phẩm</h3>
      {products.map((p) => (
        <Product key={p.id} product={p} addToCart={addToCart} />
      ))}
      <h3>Giỏ hàng</h3>
      <ul>
        {cart.map((c, i) => (
          <li key={i}>
            {c.name} : {c.price}đ
          </li>
        ))}
      </ul>
      <p>Tổng tiền: {total}₫</p>
    </div>
  );
}

export default ShoppingCart;
