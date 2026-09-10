import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const CartCard = ({ item }) => {
  const { addItem, removeItem, deleteItem } = useContext(CartContext);

  const product = item.product;

  return (
    <article
      className="
      bg-white
      rounded-[30px]
      shadow-xl
      hover:shadow-2xl
      duration-300
      overflow-hidden
      p-6
      flex
      flex-col
      md:flex-row
      gap-6
      items-center
      "
    >
      {/* Image */}

      <div className="w-full md:w-52">

        <img
          src={product.image}
          alt={product.title}
          className="
          w-full
          h-56
          object-cover
          rounded-2xl
          hover:scale-105
          duration-500
          "
        />

      </div>

      {/* Info */}

      <div className="flex-1 space-y-4">

        <span
          className="
          inline-block
          px-4
          py-1
          rounded-full
          bg-[#E22227]
          text-white
          text-xs
          font-semibold
          uppercase
          tracking-wider
          "
        >
          {product.category}
        </span>

        <h2 className="text-2xl font-black text-[#222B31]">
          {product.title}
        </h2>

        <h3 className="text-3xl font-black text-[#E22227]">
          {priceFormatter.format(product.price)}
        </h3>

        <p className="text-gray-500">
          Quantity : {item.quantity}
        </p>

      </div>

      {/* Actions */}

      <div className="flex flex-col items-center gap-5">

        {/* Quantity */}

        <div
          className="
          flex
          items-center
          border
          rounded-full
          overflow-hidden
          "
        >

          <button
            onClick={() => removeItem(product._id)}
            className="
            w-12
            h-12
            text-xl
            hover:bg-gray-100
            "
          >
            −
          </button>

          <div
            className="
            w-12
            h-12
            flex
            items-center
            justify-center
            font-bold
            "
          >
            {item.quantity}
          </div>

          <button
            onClick={() => addItem(product._id)}
            className="
            w-12
            h-12
            text-xl
            hover:bg-gray-100
            "
          >
            +
          </button>

        </div>

        {/* Remove */}

        <button
          onClick={() => deleteItem(product._id)}
          className="
          flex
          items-center
          gap-2
          text-red-600
          hover:text-red-700
          font-semibold
          "
        >
          <FaTrash />

          Remove

        </button>

      </div>
    </article>
  );
};

export default CartCard;