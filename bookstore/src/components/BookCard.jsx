import {Link} from 'react-router-dom'

const BookCard = (props) => {

    const {book} = props 
    const {_id,image, title} = book;

  return (
    <li className="h-[250px] shadow-xl cursor-pointer border border-[#0004] w-43 md:m-2">
        <Link to={`/book/${_id}`}>
           <div className="h-[85%]">
            <img className="w-80 object-cover h-full" src={image} alt={title}/>
        </div>
        <div className="h-[15%] flex justify-center items-center">
        <h1 className="text-center text-sm font-semibold">{title.length > 20 ? `${title.slice(0,20)}...`: title}</h1>
        </div>
        </Link>
    </li>
  )
}

export default BookCard