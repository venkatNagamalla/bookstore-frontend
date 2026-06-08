import { useEffect } from "react";
import { useState } from "react";

const DisplayBook = (props) => {
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { bookDetails } = props;
  const {
    author,
    description,
    genre,
    image,
    isCart,
    isFavourite,
    language,
    pages,
    price,
    publisher,
    stock,
    title,
  } = bookDetails;

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < 4) {
      setQuantity((prev) => prev + 1);
    }
  };

  const addToCart = async () => {
    const book = {
      bookId: bookDetails._id,
      title,
      image,
      price,
      quantity,
    };
    const url = "https://bookstore-backend-xuej.onrender.com/cart/add";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(book),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok) {
    return;
}

setIsAddedToCart(true); 
    
  };

  const checkCart = async () => {
    try {
      const url = `https://bookstore-backend-xuej.onrender.com/cart/check/${bookDetails._id}`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      setIsAddedToCart(data.isAdded);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    checkCart();
  }, []);

  return (
    <div className="flex flex-col justify-center md:flex-row md:items-center h-full">
      <div className="flex md:w-[30%] justify-center items-center">
        <img className="w-40 md:w-62 shadow-xl" src={image} alt={title} />
      </div>

      <div className="p-4 md:w-[60%] flex flex-col items-start border-black mt-5 md:mt-0">
        <h2 className="text-2xl md:text-4xl font-bold">{title}</h2>
        <p className="text-md md:text-lg mt-1">
          Author: <span className="text-gray-700">{author}</span>
        </p>
        <p className="text-sm md:text-lg mt-1 text-gray-700">{description}</p>
        <div className="flex items-center mt-2 md:mt-5">
          <p className="text-md mr-2 bg-green-500 px-2">{genre}</p>
          <p className="text-sm font-semibold">{language}</p>
        </div>

        <h3 className="text-xl mt-2 font-semibold">{price} Rs</h3>
        <div className="flex mt-3">
          <button
            onClick={handleDecrement}
            className="px-4 cursor-pointer bg-gray-300 rounded font-bold"
          >
            -
          </button>
          <p className="mx-3 font-semibold">
            Quantity <span className="text-xl">{quantity}</span>
          </p>
          <button
            onClick={handleIncrement}
            className="px-4 cursor-pointer bg-gray-300 rounded font-bold"
          >
            +
          </button>
        </div>
        <div className="mt-5">
          <button
            onClick={isAddedToCart ? null : addToCart}
            className={`px-5 py-1 ${isAddedToCart ? "bg-gray-400 cursor-not-allowed" : "bg-amber-400 cursor-pointer"}`}
          >
            {isAddedToCart ? "Added to Cart ✅" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayBook;
