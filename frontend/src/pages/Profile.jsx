import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AddressContext } from "../context/AddressContext";
import { AuthContext } from "../context/AuthContext";
import { OrderContext } from "../context/OrderContext";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { orders } = useContext(OrderContext);
  const { address } = useContext(AddressContext);

  return (
   
<main className="min-h-screen bg-[#F8F8F8] py-14">

<div className="max-w-7xl mx-auto px-5">

<div className="grid lg:grid-cols-[350px_1fr] gap-10">

{/* LEFT */}

<div className="bg-white rounded-[30px] shadow-xl p-8 text-center h-fit">

<div
className="
w-32
h-32
mx-auto
rounded-full
bg-[#E22227]
text-white
flex
items-center
justify-center
text-5xl
font-black
"
>
{user.username
.split(" ")
.map(word=>word[0])
.join("")
.toUpperCase()}
</div>

<h2 className="text-3xl font-black mt-6 text-[#222B31]">
{user.username}
</h2>

<p className="text-gray-500 mt-2">
{user.email}
</p>

<span
className="
inline-block
mt-5
px-5
py-2
rounded-full
bg-[#222B31]
text-white
uppercase
tracking-wider
text-sm
"
>
{user.role}
</span>

<button
onClick={logout}
className="
mt-8
w-full
bg-red-600
hover:bg-red-700
text-white
rounded-full
py-4
font-bold
duration-300
"
>
Logout
</button>

</div>

{/* RIGHT */}

<div className="space-y-8">

{/* Heading */}

<div>

<p className="uppercase tracking-[5px] text-[#E22227] font-semibold">

My Dashboard

</p>

<h1 className="text-5xl font-black text-[#222B31] mt-2">

Welcome Back 👋

</h1>

<p className="text-gray-500 mt-3">

Manage your orders, address and account.

</p>

</div>

{/* Stats */}

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-white rounded-[25px] shadow-lg p-8">

<p className="text-gray-500">
Orders
</p>

<h2 className="text-5xl font-black text-[#E22227] mt-3">
{orders?.length || 0}
</h2>

</div>

<div className="bg-white rounded-[25px] shadow-lg p-8">

<p className="text-gray-500">

Addresses

</p>

<h2 className="text-5xl font-black text-[#E22227] mt-3">

{address?.length || 0}

</h2>

</div>

<div className="bg-white rounded-[25px] shadow-lg p-8">

<p className="text-gray-500">

Account

</p>

<h2 className="text-3xl font-black mt-5 text-[#222B31]">

Active

</h2>

</div>

</div>

{/* Quick Actions */}

<div className="bg-white rounded-[30px] shadow-xl p-8">

<h2 className="text-3xl font-black mb-8">

Quick Actions

</h2>

<div className="grid md:grid-cols-2 gap-5">

<button
onClick={()=>navigate("/orders")}
className="
bg-[#E22227]
hover:bg-[#C7080C]
text-white
rounded-2xl
py-5
font-bold
duration-300
"
>
📦 My Orders
</button>

<button
onClick={()=>navigate("/address")}
className="
border-2
border-[#222B31]
rounded-2xl
py-5
font-bold
hover:bg-[#222B31]
hover:text-white
duration-300
"
>
📍 Manage Address
</button>

<button
onClick={()=>navigate("/wishlist")}
className="
border-2
border-[#222B31]
rounded-2xl
py-5
font-bold
hover:bg-[#222B31]
hover:text-white
duration-300
"
>
❤️ Wishlist
</button>

<button
onClick={()=>navigate("/")}
className="
border-2
border-[#222B31]
rounded-2xl
py-5
font-bold
hover:bg-[#222B31]
hover:text-white
duration-300
"
>
🛍 Continue Shopping
</button>

</div>

</div>

</div>

</div>

</div>

</main>
);
 
};

export default Profile;
