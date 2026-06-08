import { useEffect, useState } from "react";
import Headers from "./Headers";
import Loader from "./Loader";
import Failure from "./Failure";
import CartItem from "./CartItem";
import Footer from './Footer'

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
};

const Cart = () => {
  const [cartBooks, setCartBooks] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const getCart = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    const url = "https://bookstore-backend-xuej.onrender.com/cart/";
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };

    const response = await fetch(url, options);

    if (!response.ok) {
      setApiStatus(apiStatusConstants.failure);
      return;
    }
    const data = await response.json();
    setCartBooks(data.data.items);
    setApiStatus(apiStatusConstants.success);
  };

  useEffect(() => {
    getCart();
  }, []);


  // error in this func

  const clearCart = async () => {
  const url = "https://bookstore-backend-xuej.onrender.com/cart/clear";
  const options = {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };
  const response = await fetch(url, options);
  if (response.ok) {
    setCartBooks([]); // ← clears UI instantly
  }
};



  const renderLoader = () => (
    <div className="min-h-screen flex items-center justify-center">
      <Loader />
    </div>
  );

  const renderFailure = () => {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Failure />
        <button
          onClick={getCart}
          className="bg-red-600 px-4 text-white rounded cursor-pointer mt-3 py-1"
        >
          Retry
        </button>
      </div>
    );
  };

  const handleRemove = (id) => {
  setCartBooks((prev) => prev.filter((item) => item._id !== id));
};



  const renderCartItems = () => (
    <div className="flex flex-col w-full min-h-[90vh] md:w-[60%] lg:w-[80%]">
      {/* implement clear cart with backend api */}
      <button onClick={clearCart}  className="bg-red-500 text-white self-end mr-2 py-1 rounded cursor-pointer px-3">
          Clear Cart
        </button>
        <ul className="px-2 flex w-full flex-col items-center">
        {cartBooks.map((eachBook) => (
          <CartItem key={eachBook._id} cartBook={eachBook} onRemove={handleRemove} />
        ))}
      </ul>
        {renderTotalPrice()}
        
    </div>
  )

  const renderTotalPrice = () => {
     let totalPrice = 0;
     cartBooks.map((eachBook) => totalPrice += eachBook.price * eachBook.quantity)
     return <div className="shadow-lg px-5 py-2 mt-2">
      <h1 className="font-semibold text-xl">Grand Total: <span className="text-green-600">{totalPrice}Rs</span></h1>
     </div>
  }

  const renderCartBooks = () => {
    return cartBooks.length === 0 ? (
      <div className="min-h-[90vh] flex justify-center items-center text-2xl">
      <h1>Cart is Empty!</h1>
      </div>
    ) : (
      renderCartItems()
    );
  };

  const cartBooksData = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader();
      case apiStatusConstants.failure:
        return renderFailure();
      case apiStatusConstants.success:
        return renderCartBooks();
      default:
        return null;
    }
  };

  return (
    <>
      <Headers />
      <section className="my-5 flex flex-col items-center">
        {cartBooksData()}
      </section>
      <Footer/>
    </>
  );
};

export default Cart;
