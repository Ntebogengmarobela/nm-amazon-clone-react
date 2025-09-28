import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";
import Product from "./Product";

const Products = () => {
  return (
    <>
      <div className="products_row">
        <Product
          id="p1"
          title="Apple iPhone 16 Pro 128 GB: 5G Smartphone with Apple Intelligence, Camera Control, a18 Chip and a Huge Leap in Battery Life. Works with AirPods; Desert Titanium"
          image="https://m.media-amazon.com/images/I/61JvFLHZ6NL._AC_UL800_FMwebp_QL65_.jpg"
          rating={5}
          price={23999}
        />
        <Product
          id="p2"
          title="Apple Watch Series 10 (GPS + Cellular 42mm) Smartwatch with Gold Titanium Case with Gold Milanese Loop. Fitness Tracker, ECG App, Always-On Retina Display, Carbon Neutral"
          image="https://m.media-amazon.com/images/I/91P4q1pjp+L._AC_UL800_FMwebp_QL65_.jpg"
          rating={5}
          price={18802}
        />
      </div>
      <div className="products_row">
        <Product
          id="p3"
          title="Apple MacBook Pro Laptop with M4 chip with 10 core CPU and 10 core GPU: Built for Apple Intelligence, 14.2-inch Liquid Retina XDR Display, 16GB Unified Memory, 512GB SSD Storage; Silver"
          image="https://m.media-amazon.com/images/I/61F42+I6LgL._AC_SX679_.jpg"
          rating={5}
          price={32772}
        />
        <Product
          id="p4"
          title="Apple AirPods Max Wireless Over‑Ear Headphones, Pro‑Level Active Noise Cancellation, Transparency Mode, Personalised Spatial Audio, USB‑C Charging, Bluetooth Headphones for iPhone, Starlight"
          image="https://m.media-amazon.com/images/I/71PWOZZgarL._AC_SX679_.jpg"
          rating={5}
          price={11999}
        />
        <Product
          id="p5"
          title="Apple iPad Pro 13-inch (M4): Ultra Retina XDR display, 512GB, Landscape 12MP Front Camera/12MP Back Camera, LiDAR scanner, Wi-Fi 6E, Face ID, All-Day Battery Life, Standard glass - Silver"
          image="https://m.media-amazon.com/images/I/715p8tzzCnL._AC_SX679_.jpg"
          rating={5}
          price={31499}
        />
      </div>
      <div className="products_row">
        <Product
          id="p6"
          title="Apple Pencil (USB-C) ​​​​"
          image="https://m.media-amazon.com/images/I/41s9DmRSgcL._AC_SX679_.jpg"
          rating={5}
          price={1799}
        />
      </div>
    </>
  );
};

export default Products;
