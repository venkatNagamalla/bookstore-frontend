import { useEffect ,useState} from "react";
import Headers from "./Headers";
import Loader from "./Loader";
import Failure from "./Failure";
import BookCard from "./BookCard";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS"
}

const Home = () => {

  const [sampleBooksData,setSampleBooksData] = useState("")
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getSampleBooks = async() => {
       setApiStatus(apiStatusConstants.inProgress)
       const url = "https://bookstore-backend-xuej.onrender.com/books/";
       const options = {
        method: "GET",
        headers:{
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
       }

       const response = await fetch(url,options);
       if(!response.ok){
           setApiStatus(apiStatusConstants.failure);
           return;
       }
       const data = await response.json()
       setApiStatus(apiStatusConstants.success)
       setSampleBooksData(data)
  }


  useEffect(()=>{
      getSampleBooks()
      window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  },[])

  const renderBooks = () => (
    <>
      <ul className="flex flex-wrap gap-4 mt-8 justify-center w-full">
        {sampleBooksData.slice(sampleBooksData.length-5,sampleBooksData.length-1).map((eachBook) => <BookCard key={eachBook._id} book={eachBook} />)}
     </ul>
     <Link to="/allBooks">
     <button className="mt-8 bg-green-600 px-4 py-1 rounded text-white cursor-pointer">More...</button>
       
     </Link>
    
    </>
  )

  const renderSampleBooks = () => (
     sampleBooksData.length === 0 ? <h2>Noo Books!</h2>: renderBooks()
  )

  const renderLoader = () => (
     <div className="min-h-40 flex items-center justify-center">
       <Loader/>
     </div>
  )

  const renderFailure = () =>{
      return <div className="min-h-40 flex flex-col items-center justify-center">
         <Failure/>
         <button onClick={getSampleBooks} className="bg-red-600 px-4 text-white rounded cursor-pointer mt-3 py-1">Retry</button>
      </div>
  }

  const sampleBooks = () => {
      switch (apiStatus){
         case apiStatusConstants.inProgress:
          return renderLoader()
          case apiStatusConstants.success:
          return renderSampleBooks()
          case apiStatusConstants.failure:
          return renderFailure()
          default:
            return null;
     }
  }

  return (
    <>
      <Headers />
      <section className="p-2 py-5">
        <div className="lg:h-[90vh] pt-10 flex md:px-5 flex-col md:flex-row">
          <div className="w-full h-full mb-5 md:mb-0 md:p-3 md:pl-6 md:w-[60%] flex flex-col items-center md:items-start justify-center">
            <h1 className="text-4xl text-center md:text-start md:text-5xl lg:text-6xl mb-3">Every story worth<br/> reading starts here.</h1>
            <p className="text-sm md:text-md lg:text-lg text-center md:text-left">
              Discover handpicked titles across fiction, non-fiction, and
              everything in between. Whether you're chasing a new obsession or revisiting an old favourite, we've curated a world of books just for you.
            </p>
            <Link to="/allbooks">
            <button  className="bg-green-500 cursor-pointer px-6 py-2 mt-5 text-white">Discover More</button>
              
            </Link>
          </div>

          <div className="w-full h-full md:w-[40%] flex flex-col items-center justify-center">
            <img
              className="w-60 md:w-60 lg:w-80"
              src="https://pngimg.com/uploads/book/book_PNG51090.png"
              alt="book"
            />
            <p className="italic font-semibold">a world of stories awaits</p>
          </div>
        </div>

        {/* */}
        <div className="mt-15 flex flex-col items-center">
           <h2 className="text-bg mb-5 w-60 lg:w-80 text-white text-lg text-center">Sample Books</h2>
           {sampleBooks()}
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default Home;
