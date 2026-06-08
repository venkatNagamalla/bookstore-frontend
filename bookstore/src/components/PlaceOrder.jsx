import Headers from './Headers';
import Footer from './Footer';
import { Link } from 'react-router-dom';

const PlaceOrder = () => {
  return (
    <>
    <Headers/>
    <div className='flex min-h-[90vh] flex-col justify-center items-center font-semibold'>
        <h1 className='text-2xl '>Order placed successfully!</h1>
        <Link to="/"><button className='px-2 py-1 mt-1 rounded cursor-pointer bg-green-600'>Go to Home</button></Link>
    </div>
    <Footer/>
    </>

  );
}

export default PlaceOrder;