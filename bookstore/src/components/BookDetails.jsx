import {useState,useEffect} from 'react';
import { useParams } from 'react-router-dom';
import Footer from "./Footer";
import Loader from './Loader';
import Failure from './Failure';
import Headers from "./Headers";
import DisplayBook from './DisplayBook';

const apiStatusConstants={
    initial: "INITIAL",
    success : "SUCCESS",
    failure: "FAILURE",
    inProgress : "IN_PROGRESS"
}

const BookDetails = () => {

    const {bookId} = useParams();

    const [bookDetails,setBookDetails] = useState("");
    const [apiStatus,setApiStatus] = useState(apiStatusConstants.initial);
    

    const getBookDetails = async() => {
        setApiStatus(apiStatusConstants.inProgress);
        const url = `https://bookstore-backend-xuej.onrender.com/books/${bookId}`;
        const options = {
            method : "GET",
            headers :{
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        }

        const response = await fetch(url,options);
        if(!response.ok){
            setApiStatus(apiStatusConstants.failure)
            return;
        }
        const data = await response.json();
        setBookDetails(data);
        setApiStatus(apiStatusConstants.success);



    }

    useEffect(()=>{
       getBookDetails();
        window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    },[]);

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

  const renderBookDetails = () => (
     <DisplayBook bookDetails={bookDetails} />
  )
  
    const bookDetailsSection = () => {
        switch (apiStatus){
           case apiStatusConstants.inProgress:
            return renderLoader();
           case apiStatusConstants.failure:
            return renderFailure();
            case apiStatusConstants.success:
                return renderBookDetails();
            default:
                return null

        }
    }

  return (
    <>
      <Headers/>
       <section className="h-screen py-1 my-5 md:my-0">
         {bookDetailsSection()}
       </section>
      <Footer/> 
    </>
  );
}

export default BookDetails;
