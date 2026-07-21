import SearchBar from "../Components/SearchBar";
import ProductCard from "../Components/ProductCard";
import CategoryList from '../Components/CategoryList';
import {useState} from "react";
// import SearchBar from '../Components/SearchBar';
import { useNavigate } from "react-router-dom";

function Home() {

  const categories = [
    { id: 1, name: "All" },
    { id: 2, name: "Laptop" },
    { id: 3, name: "Mobile" },
    { id: 4, name: "Headphones" },
    { id: 5, name: "Watch" }
  ];

  const products = [
    {
      id: 1,
      name: "Dell Inspiron",
      category: "Laptop",
      price: 50000
    },
    {
      id: 2,
      name: "MacBook Air",
      category: "Laptop",
      price: 90000
    },
    {
      id: 3,
      name: "iPhone 16",
      category: "Mobile",
      price: 75000
    },
    {
      id: 4,
      name: "Samsung Galaxy",
      category: "Mobile",
      price: 65000
    },
    {
      id: 5,
      name: "Boat Headphones",
      category: "Headphones",
      price: 3000
    },
    {
      id: 6,
      name: "Smart Watch",
      category: "Watch",
      price: 8000
    }
  ];

  const [selectedCategory,setSelectedCategory]=useState("All");
  const [searchText,setSearchText]=useState("");
  const [cartItems,setCartItems]=useState([]);

  const navigate=useNavigate();

  const addToCart=(product) =>{
    const isLoggedIn=localStorage.getItem("isLoggedIn");

    if(isLoggedIn !== "true"){
      navigate("/login");
      return;
    }
    setCartItems([...cartItems,product]);
  }

  // const filteredProducts= selectedCategory === "All"? products : products.filter ((product)=> product.category === selectedCategory);
  const filteredProducts=products.filter((product)=>{
    
    //category filter
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    //search filter
    const matchesSearch=product.name.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  })
  return (
    <>
    <SearchBar
      searchText={searchText}
      onSearchChange={setSearchText}
    />
    <CategoryList
     categories={categories}
     selectedCategory={selectedCategory}
     onSelectedCategory={setSelectedCategory}
     />
     <div className="products-container">
      {filteredProducts.map((product)=>(
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          onAddToCart={()=> addToCart(product)}
        />
      ))}
     </div>
     <h2>Cart Items ({cartItems.length})</h2>
     <ul>
      {cartItems.map((item,index)=>(
        <li key={index}>
          {item.name}- ₹{item.price}
        </li>
      ))}
     </ul>
    </>
  );
}
export default Home;
