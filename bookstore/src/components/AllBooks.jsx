import { useEffect, useState } from "react";
import Loader from "./Loader";
import Failure from "./Failure";
import BookCard from "./BookCard";
import Headers from "./Headers";
import Footer from "./Footer";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
};

const AllBooks = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [books, setBooks] = useState("");

  const getBooks = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const url = "https://bookstore-backend-xuej.onrender.com/books/";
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
    setApiStatus(apiStatusConstants.success);
    setBooks(data);
  };

  useEffect(() => {
    getBooks();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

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
          onClick={getBooks}
          className="bg-red-600 px-4 text-white rounded cursor-pointer mt-3 py-1"
        >
          Retry
        </button>
      </div>
    );
  };

  const renderBooks = () => (
      books.length === 0 ? <div className="min-h-[90vh] flex items-center justify-center"><h1 className="text-2xl">No Book found!</h1></div>:<ul className="flex flex-wrap gap-4 mt-8 justify-center w-full md:w-[90%] lg:w-[80%]">
        {books
          .map((eachBook) => (
            <BookCard key={eachBook._id} book={eachBook} />
          ))}
      </ul>
      
  );

  const allBooks = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader();
      case apiStatusConstants.failure:
        return renderFailure();
      case apiStatusConstants.success:
        return renderBooks();
      default:
        return null;
    }
  };

  const getSearch = (search) => {
  setBooks(books.filter(book =>
    book.title.toLowerCase().startsWith(search.toLowerCase())
  ));
};

  return (
    <>
      <Headers getSearch={getSearch} />
      <section className="flex justify-center my-8">{allBooks()}</section>
      <Footer/>
    </>
  );
};

export default AllBooks;
