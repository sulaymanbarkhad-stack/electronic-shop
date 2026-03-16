import Header from "./pages/Header"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Cart from "./pages/Cart"



const electronics = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    price: 999,
    image: "https://i.pinimg.com/736x/a3/c7/6f/a3c76f7a3b1146d8d09bd120339bae37.jpg",
    description: "Apple iPhone 14 Pro with A16 Bionic chip, Super Retina XDR display, and advanced camera system."
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 899,
    image: "https://i.pinimg.com/1200x/7f/ca/f0/7fcaf06015945e81df5d948a2e575a72.jpg",
    description: "Samsung flagship smartphone featuring a powerful processor, AMOLED display, and pro-grade camera."
  },
  {
    id: 3,
    name: "MacBook Pro 16-inch",
    price: 2499,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    description: "Apple MacBook Pro with M-series chip, stunning Retina display, and high performance for professionals."
  },
  {
    id: 4,
    name: "Dell XPS 13 Laptop",
    price: 1399,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    description: "Compact and powerful ultrabook with Intel processor, premium design, and long battery life."
  },
  {
    id: 5,
    name: "iPad Pro",
    price: 1099,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    description: "Apple iPad Pro with Liquid Retina display, M-series chip, and Apple Pencil support."
  },
  {
    id: 6,
    name: "Samsung Galaxy Tab S8",
    price: 799,
    image: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449",
    description: "High-performance Android tablet ideal for productivity, entertainment, and creative work."
  },
  {
    id: 7,
    name: "Sony WH-1000XM5 Headphones",
    price: 399,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90",
    description: "Industry-leading noise cancelling headphones with premium sound quality and comfort."
  },
  {
    id: 8,
    name: "Apple Watch Series 8",
    price: 429,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    description: "Smartwatch with health tracking, fitness features, and seamless Apple ecosystem integration."
  },
  {
    id: 9,
    name: "Logitech MX Master Mouse",
    price: 99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    description: "Ergonomic wireless mouse designed for productivity with customizable buttons."
  },
  {
    id: 10,
    name: "Mechanical Gaming Keyboard",
    price: 149,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212",
    description: "RGB mechanical keyboard with fast response switches for gaming and typing."
  },
  {
    id: 11,
    name: "4K Ultra HD Smart TV",
    price: 799,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    description: "Large 4K smart TV with vibrant colors, streaming apps, and cinematic experience."
  },
  {
    id: 12,
    name: "Bluetooth Speaker",
    price: 129,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    description: "Portable Bluetooth speaker with deep bass, clear sound, and long battery life."
  },
  {
    id: 13,
    name: "Digital Camera",
    price: 899,
    image: "https://i.pinimg.com/1200x/13/f4/47/13f447b12d02019d1c5feeeb6165fe80.jpg",
    description: "High-resolution digital camera suitable for photography and video recording."
  },
  {
    id: 14,
    name: "Gaming Monitor 27-inch",
    price: 499,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    description: "High refresh-rate gaming monitor with sharp visuals and smooth performance."
  },
  {
    id: 15,
    name: "Wireless Earbuds",
    price: 179,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
    description: "Compact wireless earbuds with noise isolation and excellent sound quality."
  }
];



function App() {


  return (
    <>
    <Header />

    <Routes>
      <Route path="/" element={<Home />}></Route>
       <Route path="/products" element={<Products xog={electronics} />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        
    </Routes>
 
    </>
  )
}

export default App
