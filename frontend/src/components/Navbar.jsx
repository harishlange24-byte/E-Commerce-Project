import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext';
import { AuthContext } from '../context/AuthContext';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { useState,useEffect } from 'react';
import { FaUser ,FaHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { CartContext } from '../context/CartContext';
import { GiShoppingCart } from "react-icons/gi";
import { CiSearch } from "react-icons/ci";



const Navbar = () => {
  const navigate = useNavigate()
  const [menuOpen,setMenuOpen] = useState(false)
    const { user } = useContext(AuthContext);
    const { search , setSearch,sort,setSort, selectedCategory, setSelectedCategory} = useContext(ProductContext)
    const  {wishlist} = useContext(WishlistContext)
    const {cart} = useContext(CartContext)
    
     const category = [
          "T-Shirt",
          "Sweatshirt",
    
        ]
        
    
    const handleCategory = (category)=>{

      if(selectedCategory.includes(category)){
        setSelectedCategory(
        selectedCategory.filter(c => c !== category)
        )
      }else{
        setSelectedCategory([
          ...selectedCategory,
          category
        ])
      }
    }
    const initials = user?.username
  ?.split(" ")
  .map(word => word[0])
  .join("")
  .toUpperCase();


  const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
    <>
   
    <nav  className={`top-0 sticky z-50 hidden lg:flex items-center justify-between h-20 px-8 mx-auto gap-4 bg-[#222B31]  text-[#F5F5F5] shadow-xl border-b border-[#55666E]
        ${
scrolled
? "bg-[#222B31]/90 backdrop-blur-xl shadow-2xl border-b border-[#55666E]"
: "bg-[#222B31]"
}
    `} 
    >
   
    {/* Logo */}
    <div className='flex items-center gap-3 cursor-pointer'>
     
     
    <h1
    className='text-2xl font-extrabold tracking-[4px] text-[#F5F5F5] hover:text-[#E22227] transition-300'
    onClick={()=>navigate("/")}>AVYRO</h1>

    
    </div>
    
   <div className='flex gap-5'>
 
<input
    type='text'
    value={search}
    placeholder=' Search Products ....'
    onChange={(e)=>setSearch(e.target.value)}
    className='rounded-full hover:w-80 duration-300 px-5 py-2 w-72 bg-[#55666E] text-white placeholder-gray-300 border border-transparent focus:border-[#E22227] focus:outline-none' />
    <select
    type='select'
    value={sort}
    className='px-3 py-2 rounded-lg bg-[#55666E] text-white border border-transparent focus:border-[#E22227]'
    onChange={(e)=>setSort(e.target.value)}>
      <option value="">Sort By</option>
      <option value="newest">Newest</option>
      <option value="low-high">Low to High</option>
      <option value="high-low">High to Low</option>
    </select>
<div className='flex gap-4'>
    {category.map(category=>{
      return <label  className='flex items-center gap-2 cursor-pointer text-[#D1D5DB] hover:text-[#E22227] duration-200 '
               
         key={category} >
        <input
        type='checkbox'
        
        checked={selectedCategory.includes(category)}
        onChange={(e)=>handleCategory(category)}/>
        {category}
      </label>
    })}
    </div>
    </div>
    <div className='flex items-center justify-between gap-10'>
        <h2 onClick={()=>navigate("/products")}
        className='relative group  hover:scale-110 text-[#f5f8fa] hover:text-[#E22227] transition duration-300'
        >Products</h2>
    <button  className='relative group
transition
duration-300
hover:scale-110 '
    onClick={() => navigate("/wishlist")}>
    <FaHeart className='text-[#f5f8fa] group-hover:text-[#E22227]  transition
duration-300' size={22}/>
    <span className='absolute -top-2 -right-2 bg-[#E22227] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-md'>
    {wishlist?.products?.length || 0}
    </span>
</button>
<button className='relative group
transition
duration-300
hover:scale-110 '
onClick={()=>navigate("/cart")}>
  
<GiShoppingCart size={25}
className='text-[#f5f8fa]  duration-300 
group-hover:text-[#E22227]
transition
duration-300'/>
<span className='absolute -top-2 -right-2 bg-[#E22227] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-md'>
{cart?.items?.length || 0}
</span>
</button>
</div>

<div >
      {
  !user ? (
    <button onClick={()=>navigate("/login")}
    className='px-6
py-2.5
rounded-full
bg-[#E22227]
hover:bg-[#C7080C]
font-semibold
tracking-wide
transition-all
duration-300
hover:scale-105
shadow-lg
hover:shadow-[#E22227]/40'>Login</button>
  ) : (
     <div className='flex items-center gap-3'>
    <span className='font-medium text-[#F5F5F5]'> 
        {user?.username}</span>

<Link to={"/profile"}>
<div className={`w-11
h-11
rounded-full
bg-gradient-to-br
from-[#E22227]
to-[#6C0102]
border-2
border-white/20
flex
items-center
justify-center
font-bold
shadow-lg
cursor-pointer
hover:scale-105
transition`}>
  {initials}

</div>

</Link>
</div>
  )
}
</div>



</nav>


{/* Mobile Navbar */}
<nav className="flex lg:hidden items-center justify-between px-5 py-4 bg-[#222B31] text-white border-b border-[#55666E] sticky top-0 z-50">
    <h1
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
    >
        AVYRO
    </h1>

    <button
        onClick={() => setMenuOpen(true)}
        className="text-3xl"
    >
        ☰
    </button>
</nav>

{/* Overlay */}
{menuOpen && (
    <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={() => setMenuOpen(false)}
    />
)}

{/* Drawer */}
<div
    className={`fixed top-0 right-0 h-screen w-80 bg-[#222B31] text-white shadow-2xl z-50 transition-transform duration-300
    ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
>

    <div className="p-6 flex flex-col h-full">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
                Menu
            </h2>

            <button
                onClick={() => setMenuOpen(false)}
                className="text-3xl"
            >
                ✕
            </button>

        </div>

        {/* Search */}
        <input
            type="text"
            value={search}
            placeholder="Search Products..."
            onChange={(e) => setSearch(e.target.value)}
            className='bg-[#55666E] text-white placeholder-gray-300 border border-transparent focus:border-[#E22227] focus:outline-none px-4 py-2 mb-4 rounded-lg'
             />

        {/* Sort */}
        <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className='px-3 py-2 rounded-lg bg-[#55666E] text-white border border-transparent focus:border-[#E22227] mb-4'
  
        >
            <option value="">Sort By</option>
            <option value="newest">Newest</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
        </select>

        {/* Categories */}

        <div className="mb-5">

            <h3 className="font-semibold mb-3">
                Categories
            </h3>

            {category.map((cat) => (

                <label
                    key={cat}
                className='flex items-center gap-2 cursor-pointer text-[#D1D5DB] hover:text-[#E22227] duration-200 mb-4'
                >

                    <input
                        type="checkbox"
                        checked={selectedCategory.includes(cat)}
                        onChange={() => handleCategory(cat)}
                    />

                    {cat}

                </label>

            ))}

        </div>

        {/* Wishlist */}

        <button
            onClick={() => {
                navigate("/wishlist");
                setMenuOpen(false);
            }}
            className="border border-[#55666E]  rounded-lg  py-3 mb-4 hover:bg-[#E22227] hover:border-[#E22227]"
        >
            ❤️({wishlist?.products?.length || 0}) Wishlist
        </button>

        {/* User */}

        {!user ? (

            <button
                onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                }}
                className="border border-[#55666E]  rounded-lg  py-3 mb-4 hover:bg-[#E22227] hover:border-[#E22227]"
       
            >
                Login
            </button>

        ) : (

            <>

                <div className="flex items-center gap-3 mb-5">

                    <div className={`w-11 h-11 rounded-full  border border-gray-500 bg-gray-100 flex items-center justify-center font-bold text-lg`}>
  {initials}

</div>
                    <div>

                        <p className="font-semibold">
                            {user.username}
                        </p>

                        <p className="text-sm text-gray-500">
                            {user.email}
                        </p>

                    </div>

                </div>

                <button
                    onClick={() => {
                        navigate("/profile");
                        setMenuOpen(false);
                    }}
                   className="border border-[#55666E]  rounded-lg  py-3 mb-3 hover:bg-[#E22227] hover:border-[#E22227]"
       
                >
                    My Profile
                </button>

                <button
                    onClick={() => {
                        navigate("/orders");
                        setMenuOpen(false);
                    }}
                    className="border border-[#55666E]  rounded-lg  py-3 mb-3 hover:bg-[#E22227] hover:border-[#E22227]"
       
                >
                    My Orders
                </button>

                <button
                    onClick={() => {
                        navigate("/cart");
                        setMenuOpen(false);
                    }}
                    className="border border-[#55666E]  rounded-lg  py-3 mb-3 hover:bg-[#E22227] hover:border-[#E22227]"
       
                >
                    Cart
                </button>

            </>

        )}

    </div>

</div>


</>
    
  )
}

export default Navbar